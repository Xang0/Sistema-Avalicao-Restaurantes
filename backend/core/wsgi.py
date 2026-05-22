"""
Configuração WSGI do projeto — ponto de entrada para servidores HTTP (runserver, Gunicorn).

O Django carrega este módulo via WSGI_APPLICATION em settings.py.
A variável `application` é obrigatória; sem ela o runserver falha.
"""
import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "core.settings")

application = get_wsgi_application()
