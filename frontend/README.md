# PetShop – Frontend Angular

## Sobre o Projeto

O PetShop Frontend é uma aplicação web desenvolvida com Angular para realizar o gerenciamento de animais de estimação.

A interface permite cadastrar, listar, editar e excluir animais, consumindo uma API REST desenvolvida com Java e Spring Boot.

O projeto utiliza componentes standalone, comunicação HTTP e formulários com vinculação de dados.

## Tecnologias Utilizadas

- Angular
- TypeScript
- HTML5
- CSS3
- FormsModule
- HttpClient
- RxJS
- API REST

## Funcionalidades

- Cadastro de animais.
- Listagem de animais cadastrados.
- Edição de informações.
- Exclusão de animais.
- Formulários com validação de campos obrigatórios.
- Integração com API REST.
- Atualização da listagem após as operações.

## Dados dos Animais

O formulário trabalha com as seguintes informações:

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

```text
frontend/
│
├── public/
│
├── src/
│   │
│   ├── app/
│   │   │
│   │   ├── animais/
│   │   │   ├── animais.ts
│   │   │   ├── animais.html
│   │   │   └── animais.css
│   │   │
│   │   ├── services/
│   │   │   └── animal.service.ts
│   │   │
│   │   ├── app.ts
│   │   ├── app.html
│   │   ├── app.css
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   │
│   ├── index.html
│   └── styles.css
│
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## Configuração do Ambiente

Antes de executar o projeto, é necessário ter instalado:

- Node.js
- npm
- Angular CLI

Instale o Angular CLI:

```bash
npm install -g @angular/cli
```

## Instalação do Projeto

Clone o repositório:

```bash
git clone https://github.com/albuquerque-katarine/java-spring-angular-petshop.git
```

Entre na pasta do projeto:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

## Configuração da API

O frontend realiza a comunicação com o backend Spring Boot por meio do `HttpClient`.

No arquivo `animal.ts`, configure o endereço da API:

```typescript
private apiURL = 'http://localhost:8080/animais';
```

O backend deve estar em execução para que as operações de cadastro, consulta, edição e exclusão funcionem.

## Executando a Aplicação

Inicie o servidor de desenvolvimento:

```bash
ng serve
```

Acesse pelo navegador:

```text
http://localhost:4200
```

## Integração com a API REST

O serviço `AnimalService` centraliza as requisições HTTP realizadas pelo Angular.

| Método | Operação | Endpoint |
|---|---|---|
| GET | Listar animais | /animais |
| GET | Buscar por ID | /animais/{id} |
| POST | Cadastrar animal | /animais |
| PUT | Atualizar animal | /animais/{id} |
| DELETE | Excluir animal | /animais/{id} |

## Componentes e Serviços

### Animais

O componente `Animais` é responsável pela interface de cadastro e listagem dos animais.

Principais métodos:

- `novoAnimal()`: cria um objeto vazio.
- `listar()`: consulta os animais cadastrados.
- `salvar()`: realiza o cadastro ou atualização.
- `editar()`: carrega os dados para edição.
- `excluir()`: remove um animal.
- `limpar()`: limpa o formulário.

### AnimalService

O serviço `AnimalService` é responsável pela comunicação com a API REST.

Principais métodos:

- `listar()`: realiza a consulta dos animais.
- `buscarPorId()`: consulta um animal pelo ID.
- `cadastrar()`: envia os dados para cadastro.
- `atualizar()`: envia os dados para atualização.
- `excluir()`: solicita a exclusão de um animal.

## Objetivo do Projeto

Praticar o desenvolvimento de interfaces web utilizando Angular e TypeScript, aplicando conceitos de componentes standalone, formulários, serviços, requisições HTTP e integração com APIs REST.

## Autora

**Katarine Albuquerque**

Desenvolvimento Web | Angular | TypeScript | Java | Spring Boot | SQL

## Contatos

E-mail: [kba.2879@gmail.com](mailto:kba.2879@gmail.com)

Linkedin: [/katarine-albuquerque](https://www.linkedin.com/in/katarine-albuquerque/)
