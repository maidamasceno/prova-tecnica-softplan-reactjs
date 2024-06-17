# <img src="./public//favicon.ico/" alt="App" width="24" /> Prova Técnica Softplan ReactJs

<span>Projeto desenvolvido como Desafio Técnico de Frontend para a Softplan.</span>


<p align="center">
    <img alt="App" title="#app" src=".github/app.png" width="75%" />
</p>

<p align="center">
  <a href="#-tecnologias">Tecnologias</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-api">API</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-como-executar-o-projeto">Como executar o projeto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-como-realizar-login">Como realizar login</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-link-vercel">Link Vercel</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-demo">Demo</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-observações">Observações</a>
</p>


## 🚀 Tecnologias

Este projeto foi desenvolvido com as seguintes tecnologias:

-   [ReactJS](https://reactjs.org)
-   [TypeScript](https://www.typescriptlang.org/)
-   [Axios](https://axios-http.com/ptbr/docs/intro)
-   [Jest](https://jestjs.io/)
-   [styled-components](https://styled-components.com/)

## ☁ API

-   [json-server](https://www.npmjs.com/package/json-server) (arquivo **database.json** disponível na raíz do projeto)


## 🤔 Como executar o projeto

1. Clonar o repositorio: `git@github.com:esiammd/prueba-tecnica-softplan-reactjs.git`

2. Acessar a pasta do projeto no terminal: `cd prueba-tecnica-softplan-reactjs`

3. Instalar as dependências do projeto: `yarn`

4. Executar a versão de desenvolvimento do projeto: `yarn start`

5. Executar a API de teste (em outro terminal): `npx json-server database.json -p 3333 -w`

6. Acessar a aplicação: http://localhost:3000

## 🔐 Como realizar login

O arquivo **database.json** está formado por dois usuários teste. Um do tipo ADMIN e outro do tipo USER.

* Usuário do tipo ADMIN
```
e-mail: admin@example.com
senha: admin123
```

* Usuário do tipo USER

```
e-mail: user@example.com
senha: user123
```

Para realizar o login, basta acessar a rota `http://localhost:3000` e inserir os dados acima, ou criar um novo usuário na rota `http://localhost:3000/signup` e acessar a aplicação com os dados criados.

## 🔗 Link Vercel

https://prueba-tecnica-softplan-reactjs.vercel.app/

## 🎬 Demo

[![alt text](.github/imgVideo.png)](https://www.loom.com/share/1469ecbaf08547babe72b88953da8b41?sid=d41ef524-a5af-4dd4-a665-5dc7d48ec38c)

## 📝 Observações

1. Por limitação da API utilizada (json-server):

    * As senhas estão visíveis para simplificar. Assumo aqui que o backend é o responsável pela criptografia das senhas.

    * Ao carregar a página é feito dois gets, um para o total de página e outro para usuários.

    * Maiúsculas, minúsculas e letras com acento são tratadas de formas distintas, isto é, `José é diferente de Jose, que é diferente de josé e jose`.

2. Para fim de teste, a criação de usuário por um ADMIN implica a criação de senha, para que se possa testar realizar login com a conta criada. Em uma situação real, a senha não seria criada pelo ADMIN e a aplicação enviaria um e-mail de confirmação para o usuário criado, onde o mesmo geraria sua própria senha.
