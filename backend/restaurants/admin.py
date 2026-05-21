from django.contrib import admin
from unfold.admin import ModelAdmin, TabularInline

from .models import Restaurant, Review


class ReviewInline(TabularInline):
    """Inline de avaliações dentro da página do restaurante."""

    model = Review
    extra = 0
    readonly_fields = ("user", "rating", "comment", "created_at")
    can_delete = False
    show_change_link = True
    verbose_name = "Avaliação"
    verbose_name_plural = "Avaliações"


@admin.register(Restaurant)
class RestaurantAdmin(ModelAdmin):
    list_display = ("name", "display_rating", "display_review_count", "created_at")
    search_fields = ("name", "description")
    list_filter = ("created_at",)
    ordering = ("-created_at",)
    readonly_fields = ("created_at",)
    inlines = [ReviewInline]

    @admin.display(description="Média ★")
    def display_rating(self, obj):
        rating = obj.average_rating
        if rating is None:
            return "—"
        stars = "★" * round(rating) + "☆" * (5 - round(rating))
        return f"{rating} {stars}"

    @admin.display(description="Avaliações")
    def display_review_count(self, obj):
        return obj.review_count


@admin.register(Review)
class ReviewAdmin(ModelAdmin):
    list_display = ("restaurant", "user", "display_stars", "created_at")
    list_filter = ("rating", "restaurant")
    search_fields = ("user__username", "restaurant__name", "comment")
    readonly_fields = ("created_at",)
    ordering = ("-created_at",)

    @admin.display(description="Nota")
    def display_stars(self, obj):
        return "★" * obj.rating + "☆" * (5 - obj.rating)
