"""
Roteador principal do projeto (URLconf raiz).

Toda requisição HTTP entra aqui primeiro e é encaminhada para:
  - /admin/  → painel administrativo Django
  - /api/    → API REST (app restaurants)
"""
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    # Interface web para o administrador gerenciar dados (sem passar pelo Angular)
    path("admin/", admin.site.urls),
    # Prefixo da API consumida pelo frontend Angular
    path("api/", include("restaurants.urls")),
]
