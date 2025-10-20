# 📝 To-Do List API

Uma API simples e leve para gerenciamento de tarefas (to-do list), desenvolvido com **Node.js**, **Express** e **SQLite**. O projeto foi criado com um maior foco em aprendizagem de certas tecnologias, como o Node.js, Express, SQLite e também conceitos como Programação Orientada a Objetos.

## 🚀 Tecnologias

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [SQLite](https://www.sqlite.org/)
- [ES Modules](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules)

## Estrutura de Diretório

- `src/` -> Pasta que contém todo o código-fonte da aplicação (source)

- `Routes` -> Arquivo que determina as funções de cada rota
- `Controllers` -> Arquivo que contém todas as lógicas e regras de cada função de rota
- `Models` -> Contém modelos prontos para acessar o Banco de Dados
- Config -> Contém arquivos de configuração

## ⚙️ Instalação

- Clone do Repositório
```git clone https://github.com/JVKW/ToDo-API.git```

- Entre na pasta do projeto
```cd ToDo-API```

- Instale as dependências NPM
```npm install```

- Inicie o Servidor
```npm start```

> O servidor por padrão roda em:
👉 http://localhost:3000

## 🧩 Banco de Dados
O projeto utiliza **SQLite**, um banco simples e leve de configurar.
o arquivo do banco é criado automaticamente em `src/database/todo.db`

Para criar a tabela (caso ainda não exista):
```
CREATE TABLE IF NOT EXISTS tarefas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  descricao TEXT,
  completed INTEGER DEFAULT 0
);

```

## 📡 Rotas da API (Endpoints)

🚧 EM DESENVOLVIMENTO

## 🧠 Conceitos de Aplicação Esperados
- Estrutura da camas (MVC simplificado)
- Manipulação de Banco de Dados com **SQLite** e **Promisses**
- Orientação a Objetos (Classe Tarefa)
- Express JSON Middleware `(express.json())`

## 📘 Aprendizados
Este repositório serve como base pessoal para aprender:
- Como montar uma API Rest do zero.
- Como estruturar um backend.
- Como trabalhar com banco de dados local usando SQLite.
- Como aplicar conceitos de programação em POO.

> 🚧 Este repositório amador está em desenvolvimento!