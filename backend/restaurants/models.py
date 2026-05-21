"""
Camada de dados (ORM) — define tabelas e regras no banco.

Restaurant: cadastrado pelo admin.
Review: avaliação (0–5 estrelas + comentário) feita por um usuário autenticado.
"""
from django.contrib.auth.models import User
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class Restaurant(models.Model):
    """Restaurante disponível para avaliação."""

    name = models.CharField(max_length=255, verbose_name="Nome do Restaurante")
    description = models.TextField(verbose_name="Descrição")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]  # Mais recentes primeiro

    def __str__(self):
        return self.name

    @property
    def average_rating(self):
        """Média das notas; None se ainda não houver avaliações."""
        reviews = self.reviews.all()
        if not reviews.exists():
            return None
        return round(sum(r.rating for r in reviews) / reviews.count(), 1)

    @property
    def review_count(self):
        """Quantidade total de avaliações deste restaurante."""
        return self.reviews.count()


class Review(models.Model):
    """Avaliação de um usuário para um restaurante."""

    # related_name='reviews' permite restaurant.reviews.all()
    restaurant = models.ForeignKey(
        Restaurant, on_delete=models.CASCADE, related_name="reviews"
    )
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    rating = models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(5)],
        verbose_name="Estrelas (0 a 5)",
    )
    comment = models.TextField(verbose_name="Comentário")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        constraints = [
            # Regra de negócio: cada usuário avalia um restaurante apenas uma vez
            models.UniqueConstraint(
                fields=["restaurant", "user"],
                name="unique_review_per_user_restaurant",
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.restaurant.name} ({self.rating}/5)"
