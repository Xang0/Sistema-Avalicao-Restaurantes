"""
Configuração ASGI do projeto — ponto de entrada para servidores assíncronos (Uvicorn, Daphne).

Necessário para WebSockets e deploy async; o runserver de desenvolvimento usa WSGI.
"""
import os

from django.core.asgi import get_asgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "core.settings")

application = get_asgi_application()
