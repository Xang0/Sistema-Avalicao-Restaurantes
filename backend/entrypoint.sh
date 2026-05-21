#!/bin/sh
# Script executado ao iniciar o container Docker do backend.
# Garante que o schema do PostgreSQL está sincronizado antes de subir o servidor.
set -e

# Gera migrations se os models mudaram
python manage.py makemigrations restaurants --noinput
# Aplica migrations no banco (cria/atualiza tabelas)
python manage.py migrate --noinput

# Executa o comando principal do container (ex.: runserver)
exec "$@"
