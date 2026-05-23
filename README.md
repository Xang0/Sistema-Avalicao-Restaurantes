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
- **Frontend:** Angular 19 + **Bootstrap 5** (interface responsiva)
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

## Modelo Entidade-Relacionamento (MER)

Banco de dados: **PostgreSQL** (`restaurante_db`). O diagrama inclui as tabelas do app `restaurants`, o usuário padrão do Django (`auth_user`) e o token da API (`authtoken_token`).

### Diagrama

```mermaid
erDiagram
    AUTH_USER {
        bigint id PK
        varchar username UK
        varchar password
        varchar email
        boolean is_staff
        boolean is_active
        datetime date_joined
    }
    AUTHTOKEN_TOKEN {
        varchar key PK
        bigint user_id FK UK
        datetime created
    }

    RESTAURANTS_RESTAURANT {
        bigint id PK
        varchar name
        text description
        datetime created_at
    }

    RESTAURANTS_REVIEW {
        bigint id PK
        bigint restaurant_id FK
        bigint user_id FK
        int rating "0 a 5"
        text comment
        datetime created_at
    }

    AUTH_USER ||--o{ RESTAURANTS_REVIEW : escreve
    RESTAURANTS_RESTAURANT ||--o{ RESTAURANTS_REVIEW : recebe
    AUTH_USER ||--o| AUTHTOKEN_TOKEN : autentica
```

### Relacionamentos

| Relacionamento | Cardinalidade | Descrição |
|----------------|---------------|-----------|
| **User → Review** | 1 : N | Um usuário pode avaliar vários restaurantes. |
| **Restaurant → Review** | 1 : N | Um restaurante recebe várias avaliações. |
| **User + Restaurant → Review** | — | No máximo **1** avaliação por par (usuário, restaurante). |
| **User → Token** | 1 : 0..1 | Token de autenticação da API (DRF). |
**Exclusão:** `ON DELETE CASCADE` em `Review` quando `User` ou `Restaurant` é removido.

### Entidades

| Tabela | Descrição | Atributos principais |
|--------|-----------|----------------------|
| `auth_user` | Usuário do sistema | `username` (UK), `password`, `is_staff` (admin) |
| `authtoken_token` | Token da API REST | `key` (UK), `user_id` (FK, UK) |
| `restaurants_restaurant` | Restaurante cadastrado | `name`, `description`, `created_at` |
| `restaurants_review` | Avaliação (0–5 estrelas + comentário) | `restaurant_id` (FK), `user_id` (FK), `rating`, `comment` |

**Restrição:** `UNIQUE (restaurant_id, user_id)` em `restaurants_review` — cada usuário avalia um restaurante apenas uma vez.

**Observação:** a média de estrelas e a contagem de avaliações são calculadas na aplicação (não são colunas no banco).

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
