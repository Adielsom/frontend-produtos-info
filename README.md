# InfoTech Store — Front-end em React

Interface Web desenvolvida em **React** com **Vite** para o catálogo de produtos de informática do Projeto Integrador Full Stack, referente à disciplina de **Programação para Internet II** (Curso Superior de Tecnologia em Análise e Desenvolvimento de Sistemas — IFPI Campus Corrente), sob orientação do Prof. Dr. Misael Costa Júnior.

---

## Integrantes

* **Adielson de Oliveira Santos**
* **Rafael Henrique**
* **Caio Vieira**

---

## Descrição do Projeto

A **InfoTech Store** é uma aplicação front-end componentizada que apresenta o catálogo de produtos de uma loja de informática organizada nas categorias **Hardware**, **Periféricos**, **Armazenamento** e **Monitores**. 

O projeto aplica a divisão de responsabilidades em componentes reutilizáveis, passagem dinâmica de dados via `props` e estilização customizada em CSS com layout responsivo em Flexbox:

* **`Cabecalho.jsx`:** Exibe o título da loja e a descrição institucional.
* **`ProdutoCard.jsx`:** Cartão reutilizável que recebe via `props` o nome, marca, categoria, preço, quantidade em estoque e prazo de garantia de cada produto.
* **`Rodape.jsx`:** Apresenta os créditos da aplicação e a identificação dos integrantes da equipe.
* **`App.jsx`:** Componente principal que estrutura a página e renderiza os 6 produtos em destaque.

---

## Tecnologias Utilizadas

* **React** (Biblioteca para construção de interfaces)
* **Vite** (Ferramenta de build e servidor de desenvolvimento)
* **JavaScript (JSX)**
* **CSS3** (Layout responsivo com Flexbox)
* **Node.js & npm** (Gerenciamento de pacotes e execução)

---

## Instruções de Execução

1. **Clone este repositório:**
   ```bash
   git clone [https://github.com/Adielsom/frontend-produtos-info.git](https://github.com/Adielsom/frontend-produtos-info.git)
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd frontend-produtos-info
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Acesse no navegador:**
   Abra o endereço local exibido no terminal (geralmente `http://localhost:5173/`).

---

## Integração com o Back-end

Este front-end representa a interface visual do sistema cuja API REST em Java com Spring Boot e PostgreSQL está disponível em:
* **Repositório da API:** [https://github.com/Adielsom/API-PRODUTO-INFO](https://github.com/Adielsom/API-PRODUTO-INFO)
