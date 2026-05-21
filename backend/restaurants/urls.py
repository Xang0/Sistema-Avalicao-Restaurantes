"""
Roteador da API REST (prefixo /api/ definido em core/urls.py).

Mapeia cada URL para a view responsável pelo endpoint.
"""
from django.urls import path

from . import views

urlpatterns = [
    # Autenticação
    path("auth/register/", views.RegisterView.as_view(), name="register"),
    path("auth/login/", views.LoginView.as_view(), name="login"),
    path("auth/me/", views.MeView.as_view(), name="me"),
    # Restaurantes
    path("restaurants/", views.RestaurantListCreateView.as_view(), name="restaurant-list"),
    path(
        "restaurants/<int:pk>/",
        views.RestaurantDetailView.as_view(),
        name="restaurant-detail",
    ),
    # Avaliações
    path("reviews/", views.ReviewListCreateView.as_view(), name="review-list"),
]
