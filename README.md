# PetShop – Sistema de Gerenciamento de Animais

![PetShop](./assets/banner.png)

## Sobre o Projeto

O PetShop é uma aplicação web desenvolvida para realizar o cadastro e o gerenciamento de animais de estimação.

O sistema permite cadastrar, consultar, editar e excluir animais, armazenando as informações em um banco de dados MySQL.

O projeto utiliza Angular no frontend e Java com Spring Boot no backend, integrados por meio de uma API REST.

## Tecnologias Utilizadas

### Frontend
- Angular
- TypeScript
- HTML5
- CSS3
- FormsModule
- HttpClient
- API REST

### Backend
- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate

### Banco de Dados
- MySQL

## Funcionalidades

- Cadastro de animais.
- Listagem de animais cadastrados.
- Edição dos dados dos animais.
- Exclusão de animais.
- Integração entre Angular e Spring Boot.
- Armazenamento dos dados no MySQL.

## Dados Cadastrados

O sistema trabalha com as seguintes informações:

| Campo | Descrição |
|---|---|
| ID | Identificação do animal |
| Nome | Nome do animal |
| Espécie | Cachorro, gato, ave ou outro |
| Raça | Raça do animal |
| Idade | Idade do animal |
| Nome do Tutor | Responsável pelo animal |
| Telefone | Contato do tutor |

## Estrutura do Projeto

### Frontend – Angular

```text
frontend/
│
└── src/
    └── app/
        │
        ├── animais/
        │   ├── animais.ts
        │   ├── animais.html
        │   └── animais.css
        │
        ├── services/
        │   └── animal.service.ts
        │
        ├── app.ts
        ├── app.html
        ├── app.css
        └── app.config.ts
```

### Backend – Spring Boot

```text
backend/
│
└── src/
    └── main/
        │
        ├── java/
        │   └── com/petshop/
        │       ├── controller/
        │       ├── model/
        │       ├── repository/
        │       └── service/
        │
        └── resources/
            └── application.properties
```

## Configuração do Banco de Dados

Crie o banco de dados no MySQL:

```sql
CREATE DATABASE petshop;
```

Configure o arquivo `application.properties` do Spring Boot:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/petshop

spring.datasource.username=root

spring.datasource.password=sua_senha

spring.jpa.hibernate.ddl-auto=update

spring.jpa.show-sql=true
```

Substitua `sua_senha` pela senha configurada no seu MySQL.

## Endpoints da API REST

A aplicação utiliza os seguintes endpoints:

| Método | Endpoint | Funcionalidade |
|---|---|---|
| GET | /animais | Listar animais |
| GET | /animais/{id} | Buscar animal por ID |
| POST | /animais | Cadastrar animal |
| PUT | /animais/{id} | Atualizar animal |
| DELETE | /animais/{id} | Excluir animal |

## Executando o Backend

1. Abra o projeto Spring Boot no Eclipse ou IntelliJ.
2. Configure o acesso ao MySQL.
3. Execute a aplicação Java.
4. Verifique se o servidor iniciou na porta 8080.

Endereço da API:

```text
http://localhost:8080/animais
```

## Executando o Frontend

Entre na pasta do Angular:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Execute a aplicação:

```bash
ng serve
```

Acesse no navegador:

```text
http://localhost:4200
```

## Integração Angular e Spring Boot

O Angular utiliza o `HttpClient` para realizar as requisições HTTP à API REST desenvolvida com Spring Boot.

O `AnimalService` centraliza as operações de comunicação com o backend.

As operações são realizadas por meio dos métodos:

- `listar()`
- `cadastrar()`
- `atualizar()`
- `excluir()`

O backend recebe as requisições, processa as informações e realiza as operações no banco de dados MySQL.

## Objetivo do Projeto

Este projeto tem como objetivo praticar o desenvolvimento de aplicações web utilizando Angular, Java, Spring Boot e MySQL, aplicando conceitos de CRUD, API REST, integração entre frontend e backend e persistência de dados.

## Contatos

E-mail: [kba.2879@gmail.com](mailto:kba.2879@gmail.com)

Linkedin: [/katarine-albuquerque](https://www.linkedin.com/in/katarine-albuquerque/)
