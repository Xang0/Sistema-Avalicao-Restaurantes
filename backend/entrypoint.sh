#!/bin/sh
set -e

python manage.py makemigrations restaurants --noinput
python manage.py migrate --noinput

exec "$@"
