"""
Camada de controle da API (DRF) — recebe HTTP, aplica permissões e chama serializers.

Fluxo: requisição → view → serializer → model → resposta JSON.
"""
from django.contrib.auth.models import User
from rest_framework import generics, permissions
from rest_framework.authtoken.models import Token
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Restaurant, Review
from .serializers import (
    RegisterSerializer,
    RestaurantDetailSerializer,
    RestaurantSerializer,
    ReviewSerializer,
    UserSerializer,
)


class IsAdminOrReadOnly(permissions.BasePermission):
    """
    Permissão customizada para restaurantes:
    - GET (listar/ver): qualquer pessoa
    - POST (criar): apenas usuário com is_staff=True (admin)
    """

    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user and request.user.is_staff


class RegisterView(generics.CreateAPIView):
    """POST /api/auth/register/ — cadastro público de usuário."""

    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


class LoginView(ObtainAuthToken):
    """
    POST /api/auth/login/ — valida credenciais e retorna token + dados do usuário.
    O Angular guarda o token e envia em Authorization: Token <chave>.
    """

    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(
            data=request.data, context={"request": request}
        )
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data["user"]
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {
                "token": token.key,
                "user": UserSerializer(user).data,
            }
        )


class MeView(APIView):
    """GET /api/auth/me/ — retorna o usuário autenticado pelo token."""

    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)


class RestaurantListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/restaurants/ — lista todos (público)
    POST /api/restaurants/ — cadastra novo (somente admin)
    """

    queryset = Restaurant.objects.all()
    serializer_class = RestaurantSerializer
    permission_classes = [IsAdminOrReadOnly]


class RestaurantDetailView(generics.RetrieveAPIView):
    """
    GET /api/restaurants/{id}/ — detalhe com avaliações aninhadas.
    prefetch_related evita consultas N+1 ao banco.
    """

    queryset = Restaurant.objects.prefetch_related("reviews__user")
    serializer_class = RestaurantDetailSerializer
    permission_classes = [permissions.AllowAny]


class ReviewListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/reviews/?restaurant=1 — lista avaliações (filtro opcional)
    POST /api/reviews/ — cria avaliação (usuário autenticado)
    """

    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_permissions(self):
        # POST exige login; GET permanece público
        if self.request.method == "POST":
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def get_queryset(self):
        queryset = Review.objects.select_related("user", "restaurant")
        restaurant_id = self.request.query_params.get("restaurant")
        if restaurant_id:
            queryset = queryset.filter(restaurant_id=restaurant_id)
        return queryset

    def perform_create(self, serializer):
        # Associa o usuário da requisição — o cliente não pode enviar outro user
        serializer.save(user=self.request.user)
