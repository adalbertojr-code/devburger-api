# DevBurger API

API de uma hamburgueria, construída no curso Full Stack do DevClub.

## Tecnologias

Node.js, Express, Sequelize, PostgreSQL, Mongoose, MongoDB, JWT, Yup, Multer, Stripe e Docker.

## O que a API faz

- Cadastro e login de usuários com senha criptografada e token JWT
- Categorias e produtos com upload de imagem, restritos a administrador
- Pedidos salvos no MongoDB, com atualização de status pelo administrador
- Criação de intenção de pagamento com Stripe

## Como rodar

1. Suba o PostgreSQL e o MongoDB com Docker
2. Instale as dependências com `npm install`
3. Rode as migrations com `npx sequelize db:migrate`
4. Inicie com `npm run dev` — servidor na porta 3001