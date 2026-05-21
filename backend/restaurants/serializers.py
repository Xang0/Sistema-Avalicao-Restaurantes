from django.contrib.auth.models import User
from rest_framework import serializers

from .models import Restaurant, Review


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "username", "is_staff")


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = ("username", "password")

    def create(self, validated_data):
        return User.objects.create_user(
            username=validated_data["username"],
            password=validated_data["password"],
        )


class ReviewSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)

    class Meta:
        model = Review
        fields = ("id", "restaurant", "username", "rating", "comment", "created_at")
        read_only_fields = ("id", "username", "created_at")

    def validate_rating(self, value):
        if value < 0 or value > 5:
            raise serializers.ValidationError("A avaliação deve ser entre 0 e 5 estrelas.")
        return value

    def validate(self, attrs):
        request = self.context.get("request")
        if request and request.user.is_authenticated:
            restaurant = attrs.get("restaurant") or getattr(self.instance, "restaurant", None)
            if restaurant and Review.objects.filter(
                restaurant=restaurant, user=request.user
            ).exists():
                raise serializers.ValidationError(
                    "Você já avaliou este restaurante."
                )
        return attrs


class RestaurantSerializer(serializers.ModelSerializer):
    average_rating = serializers.FloatField(read_only=True, allow_null=True)
    review_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Restaurant
        fields = (
            "id",
            "name",
            "description",
            "created_at",
            "average_rating",
            "review_count",
        )
        read_only_fields = ("id", "created_at", "average_rating", "review_count")


class RestaurantDetailSerializer(RestaurantSerializer):
    reviews = ReviewSerializer(many=True, read_only=True)

    class Meta(RestaurantSerializer.Meta):
        fields = RestaurantSerializer.Meta.fields + ("reviews",)
