"""
Configurações globais do projeto Django (core).

Define apps instalados, banco de dados, middleware, autenticação da API,
CORS para o Angular e tema do painel admin.
"""
import os
from pathlib import Path

from django.urls import reverse_lazy

# Raiz do backend/ (pasta que contém manage.py)
BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = os.environ.get(
    "DJANGO_SECRET_KEY",
    "django-insecure-@v^vamqumhba3m(8povl-a=6#6#liv&2#(5oj0lxmp*x!mjo&2",
)

DEBUG = os.environ.get("DJANGO_DEBUG", "True").lower() == "true"

ALLOWED_HOSTS = os.environ.get("DJANGO_ALLOWED_HOSTS", "*").split(",")

# Apps registrados no projeto: Django nativo + DRF + CORS + domínio do sistema
INSTALLED_APPS = [
    # Tema visual do admin (deve vir antes de django.contrib.admin)
    "unfold",
    "unfold.contrib.filters",
    "unfold.contrib.forms",
    "django.contrib.admin",
    "django.contrib.auth",  # Model User usado em Review
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "rest_framework",  # API REST para o Angular
    "rest_framework.authtoken",  # Tokens de autenticação (login)
    "corsheaders",  # Permite requisições do frontend em outra origem
    "restaurants",  # App com models, views e admin do negócio
]

# Personalização do Django Admin (Unfold)
UNFOLD = {
    "SITE_TITLE": "Avaliação de Restaurantes",
    "SITE_HEADER": "Painel Administrativo",
    "SITE_URL": "/",
    "SITE_SYMBOL": "restaurant",
    "SHOW_HISTORY": True,
    "SHOW_VIEW_ON_SITE": True,
    "COLORS": {
        "font": {
            "subtle-light": "107 114 128",
            "subtle-dark": "156 163 175",
            "default-light": "75 85 99",
            "default-dark": "209 213 219",
            "important-light": "17 24 39",
            "important-dark": "243 244 246",
        },
        "primary": {
            "50": "255 247 237",
            "100": "255 231 209",
            "200": "254 205 170",
            "300": "253 164 107",
            "400": "251 120 42",
            "500": "196 92 38",
            "600": "163 74 28",
            "700": "128 58 22",
            "800": "96 43 16",
            "900": "64 29 11",
            "950": "40 18 7",
        },
    },
    "SIDEBAR": {
        "show_search": True,
        "show_all_applications": False,
        "navigation": [
            {
                "title": "Restaurantes",
                "separator": True,
                "items": [
                    {
                        "title": "Restaurantes",
                        "icon": "restaurant",
                        "link": reverse_lazy(
                            "admin:restaurants_restaurant_changelist"
                        ),
                    },
                    {
                        "title": "Avaliações",
                        "icon": "star",
                        "link": reverse_lazy(
                            "admin:restaurants_review_changelist"
                        ),
                    },
                ],
            },
            {
                "title": "Controle de Acesso",
                "separator": True,
                "items": [
                    {
                        "title": "Usuários",
                        "icon": "person",
                        "link": reverse_lazy("admin:auth_user_changelist"),
                    },
                    {
                        "title": "Grupos",
                        "icon": "group",
                        "link": reverse_lazy("admin:auth_group_changelist"),
                    },
                ],
            },
        ],
    },
}

# Pipeline processada em toda requisição (ordem importa)
MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "corsheaders.middleware.CorsMiddleware",  # CORS antes da resposta
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",  # request.user
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "core.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "core.wsgi.application"

# PostgreSQL no Docker; SQLite em desenvolvimento local sem variáveis de ambiente
if os.environ.get("POSTGRES_DB"):
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.postgresql",
            "NAME": os.environ["POSTGRES_DB"],
            "USER": os.environ.get("POSTGRES_USER", "admin"),
            "PASSWORD": os.environ.get("POSTGRES_PASSWORD", "admin"),
            "HOST": os.environ.get("DB_HOST", "db"),
            "PORT": os.environ.get("DB_PORT", "5432"),
        }
    }
else:
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": BASE_DIR / "db.sqlite3",
        }
    }

AUTH_PASSWORD_VALIDATORS = [
    {
        "NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.CommonPasswordValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.NumericPasswordValidator",
    },
]

LANGUAGE_CODE = "pt-br"
TIME_ZONE = "America/Sao_Paulo"
USE_I18N = True
USE_TZ = True

STATIC_URL = "static/"
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# Configuração global do Django REST Framework (API JSON)
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        # Angular envia: Authorization: Token <chave>
        "rest_framework.authentication.TokenAuthentication",
        "rest_framework.authentication.SessionAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        # Permissões específicas são definidas em cada view
        "rest_framework.permissions.AllowAny",
    ],
}

# Origens permitidas para o frontend Angular chamar a API
CORS_ALLOWED_ORIGINS = os.environ.get(
    "CORS_ALLOWED_ORIGINS",
    "http://localhost:4200,http://127.0.0.1:4200",
).split(",")

CORS_ALLOW_CREDENTIALS = True
