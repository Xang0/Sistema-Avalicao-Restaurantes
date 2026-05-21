# Sistema de Avaliação de Restaurantes

Projeto de Implementação Django para a disciplina **GAC116 - Programação Web** (entrega **04/06**).

## Funcionalidades

| Perfil | Ações |
|--------|--------|
| **Administrador** (`is_staff`) | Cadastrar restaurantes (painel Angular `/admin` ou Django Admin) |
| **Usuário** | Cadastrar-se, fazer login, avaliar restaurantes com **0 a 5 estrelas** e comentário |

## Integrantes

- Marcus Mendonça ([@Marcus-Programmer](https://github.com/Marcus-Programmer))
- Alexandre Moraes ([@Xang0](https://github.com/Xang0))

## Tecnologias

- **Backend:** Django 4 + Django REST Framework
- **Admin:** Django Unfold (tema customizado)
- **Frontend:** Angular 19 (CSS responsivo customizado)
- **Banco de Dados:** PostgreSQL 14 (com fallback SQLite para dev)
- **Infraestrutura:** Docker e Docker Compose

## Estrutura do projeto

```
├── backend/          # API Django
├── frontend/         # Aplicação Angular
├── docker-compose.yaml
├── dockerfile        # Imagem do backend
└── requirements.txt
```

## Como rodar com Docker

1. Clone o repositório e entre na pasta do projeto.
2. Certifique-se de ter **Docker** e **Docker Compose** instalados.
3. Na raiz, execute:

   ```bash
   docker compose up --build
   ```

4. Aguarde os serviços subirem (migrações rodam automaticamente no backend).

5. Crie um superusuário (administrador):

   ```bash
   docker compose exec web python manage.py createsuperuser
   ```

6. Acesse:

   | Serviço | URL |
   |---------|-----|
   | Frontend (Angular) | http://localhost:4200 |
   | API REST | http://localhost:8000/api/ |
   | Django Admin | http://localhost:8000/admin |

## Fluxo de uso

1. **Admin:** faça login com o superusuário criado → menu **Admin** → cadastre restaurantes.  
   Também é possível cadastrar em http://localhost:8000/admin.
2. **Usuário:** cadastre-se em **Cadastrar** → entre na lista de restaurantes → abra um restaurante → **Avaliar** (nota 0–5 + comentário).
3. Cada usuário pode enviar **uma avaliação por restaurante**.

## API (resumo)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/auth/register/` | Cadastro de usuário |
| POST | `/api/auth/login/` | Login (retorna token) |
| GET | `/api/auth/me/` | Usuário autenticado |
| GET/POST | `/api/restaurants/` | Listar / criar (POST só admin) |
| GET | `/api/restaurants/{id}/` | Detalhe com avaliações |
| GET/POST | `/api/reviews/` | Listar / criar avaliação |

Autenticação: header `Authorization: Token <token>`.

## Desenvolvimento local (sem Docker)

### Backend

```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r ../requirements.txt
python manage.py migrate
python manage.py runserver
```

Configure PostgreSQL via variáveis `POSTGRES_*` e `DB_HOST` (veja `docker-compose.yaml`) ou use SQLite omitindo `POSTGRES_DB`.

### Frontend

```bash
cd frontend
npm install
npm start
```

## Parar os containers

```bash
docker compose down
```

Para remover volumes do banco: `docker compose down -v`.
