# InfoTech Store — Front-end em React

Interface Web desenvolvida em **React** com **Vite** para o catálogo de produtos de informática do Projeto Integrador Full Stack, referente à disciplina de **Programação para Internet II** (Curso de Tecnologia em Análise e Desenvolvimento de Sistemas — IFPI Campus Corrente), sob orientação do Prof. Dr. Misael Costa Júnior.

## Integrantes
* Adielson de Oliveira Santos, Rafael Henrique e Caio Vieira

## Descrição do Projeto
Aplicação front-end componentizada que exibe o catálogo de produtos de uma loja de informática (`Hardware`, `Periféricos`, `Armazenamento` e `Monitores`), utilizando componentes reutilizáveis (`Cabecalho`, `ProdutoCard` e `Rodape`), passagem de dados via `props` e estilização customizada em CSS.

## Tecnologias Utilizadas
* React
* Vite
* JavaScript (JSX)
* CSS3 (Flexbox)
* Node.js e npm

*Acesse a pasta do projeto:
cd frontend-produtos-info

*Instale as dependências:
npm install

*Inicie o servidor de desenvolvimento:
npm run dev



---

### 2. Criar o repositório no GitHub e enviar o código (`RF08`)

1. Acesse [github.com](https://github.com) na sua conta (`Adielsom`), clique em **`+` > New repository**.
2. Em **Repository name**, digite **`frontend-produtos-info`**, deixe marcado como **Public**, **não** marque nenhuma opção de inicialização (*Add a README file* ou *.gitignore*) e clique em **Create repository**.
3. De volta ao terminal do VS Code (dentro de `meu-primeiro-react>`), execute os comandos abaixo para publicar o projeto:

```powershell
git init
git add .
git commit -m "Primeira versão do frontend"
git branch -M main
git remote add origin https://github.com/Adielsom/frontend-produtos-info.git
git push -u origin main
