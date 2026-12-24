cat > README.md << 'EOF'
# DevBurger API

API de uma hamburgueria construída na formação Full Stack do DevClub: cadastro e login com JWT, categorias e produtos com upload de imagem, pedidos e pagamento com Stripe.

## Tecnologias

Node.js, Express, Sequelize, PostgreSQL, Mongoose, MongoDB, JWT, Yup, Multer, Stripe, Docker e Biome.

## Como rodar

Suba os bancos com Docker:

    docker run --name devburger-postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres
    docker run --name devburger-mongo -p 27017:27017 -d mongo

Instale as dependências, crie o banco e as tabelas:

    npm i
    npx sequelize db:create
    npm run migrate

Crie um arquivo `.env` na raiz com a chave do Stripe (veja `.env.example`) e inicie:

    npm run dev

A API responde em `http://localhost:3001`.

## Endpoints

Públicos:

- `POST /users` cadastra usuário
- `POST /session` faz login e retorna o token JWT

Com token (`Authorization: Bearer <token>`):

- `GET /categories` lista categorias
- `GET /products` lista produtos
- `POST /orders` cria pedido
- `GET /orders` lista pedidos
- `POST /create-payment-intent` cria o pagamento no Stripe

Somente administrador:

- `POST /categories` e `PUT /categories/:id`
- `POST /products` e `PUT /products/:id`
- `PUT /orders/:id` atualiza o status do pedido

Imagens enviadas ficam em `/category-file/<arquivo>` e `/product-file/<arquivo>`.

## Estrutura

    src/
      app/
        controllers/
        middlewares/
        models/
        schemas/
      config/
      database/
        migrations/
      app.js
      routes.js
      server.js
    uploads/

## Autor

Adalberto Júnior — AI Engineer em especialização.
EOF