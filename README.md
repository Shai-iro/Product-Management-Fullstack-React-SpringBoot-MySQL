# Product Management — Fullstack CRUD

Aplicação fullstack para gerenciamento de catálogo de produtos (criação, listagem, edição e exclusão), integrada com banco de dados relacional.

Feita com base no tutorial: https://www.geeksforgeeks.org/advance-java/crud-operations-with-react-and-spring-boot-integration/

## Tecnologias Utilizadas

**Backend:**
Java 17+ & Spring Boot
Spring Web & Spring Data JPA
MySQL (via Docker)
Maven

**Frontend:**
React & Vite
Axios (consumo da API REST)
CSS3

---

## Como executar o projeto localmente

### 1. Banco de Dados (Docker)
Suba o container do MySQL na porta `3306` com o banco `productdb`:

```bash
docker run --name mysql-products -e MYSQL_ROOT_PASSWORD=123 -e MYSQL_DATABASE=productdb -p 3306:3306 -d mysql:latest
```

### 2. Backend (Spring Boot)
1. Abra a pasta do backend (`product-api`) 
2. Confira as credenciais do banco em `src/main/resources/application.properties` (porta configurada em `8081`).
3. Execute a classe principal `ProductApiApplication`.

A API estará disponível em `http://localhost:8081/api/products`.

### 3. Frontend (React)
1. Abra a pasta `product-frontend` no VS Code.
2. Instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
npm run dev
```

3. Acesse `http://localhost:5173` no navegador.