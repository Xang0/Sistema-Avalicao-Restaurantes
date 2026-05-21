#!/usr/bin/env python
"""
Ponto de entrada da linha de comando do Django.

Usado para tarefas administrativas: runserver, migrate, createsuperuser, etc.
Define qual módulo de settings carregar (core.settings) e repassa os argumentos ao Django.
"""
import os
import sys


def main():
    # Indica ao Django onde estão as configurações do projeto
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "core.settings")
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc
    execute_from_command_line(sys.argv)


if __name__ == "__main__":
    main()
