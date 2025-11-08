# Conectai API

API RESTful para o projeto Conectai, construída com Node.js e PostgreSQL. Fornece funcionalidades de autenticação e gerenciamento de usuários.

## Funcionalidades

-   **Gerenciamento de Usuários**: CRUD completo para usuários.
-   **Autenticação**: Sistema de login seguro com e-mail e senha.
-   **Tokens JWT**: Geração de JSON Web Tokens (JWT) para autorização de endpoints.

## Tecnologias

-   [Node.js](https://nodejs.org/)
-   [Express](https://expressjs.com/) (Inferido)
-   [PostgreSQL](https://www.postgresql.org/)
-   [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken) para geração de tokens JWT.
-   [bcrypt](https://github.com/kelektiv/node.bcrypt.js) para hashing de senhas.
-   [dotenv](https://github.com/motdotla/dotenv) para gerenciamento de variáveis de ambiente.

## Pré-requisitos

-   Node.js (v14 ou superior)
-   NPM ou Yarn
-   Uma instância do PostgreSQL em execução

## Configuração do Ambiente

1.  Clone o repositório:

    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd conectai
    ```

2.  Instale as dependências:

    ```bash
    npm install
    # ou
    yarn install
    ```

3.  Crie um arquivo `.env` na raiz do projeto. Você pode copiar o `.env.example` (se existir) ou criar um novo com as seguintes variáveis:

    ```env
    # Configuração do Banco de Dados
    DB_USER=seu_usuario_pg
    DB_HOST=localhost
    DB_DATABASE=conectai
    DB_PASSWORD=sua_senha_pg
    DB_PORT=5432

    # Segredo para o JWT
    JWT_SECRET=seu_segredo_super_secreto

    # Porta da Aplicação
    PORT=3000
    ```

4.  Execute as migrações do banco de dados para criar as tabelas necessárias (adicione instruções aqui se você tiver um sistema de migração).

## Executando a Aplicação

Para iniciar o servidor em modo de desenvolvimento:

```bash
npm run dev
# ou
yarn dev
```

Para iniciar o servidor em modo de produção:

```bash
npm start
```

A API estará disponível em `http://localhost:3000`.
