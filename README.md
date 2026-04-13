# Sistema de gestão de livros

Este MVP é um projeto da **Sprint: Desenvolvimento Full Stack Básico** do curso de **Desenvolvimento Full Stack da PUC-RJ**. Essa aplicação consiste em uma Single Page Application (SPA) para gestão de livros e permite o cadastro, busca, listagem e remoção de títulos através de uma interface funcional e prática.

---

## Tecnologias utilizadas
* **HTML5:** Estruturação semântica
* **CSS3:** Estilização com foco em responsividade
* **JavaScript:** Lógica de consumo da API, manipulação do DOM e navegação SPA

---

## Como Eexecutar o projeto
Abrir o arquivo `index.html` localizado na pasta `livraria-frontend/template` em qualquer navegador.

**Importante:** Certifique-se de que a API esteja em execução no `localhost:5000` para que o frontend consiga carregar e manipular os dados.

## Funcionalidades
* **Interface SPA:** Navegação entre seções sem recarregar a página.
* **Fetch API:** Consumo de API REST de forma assíncrona.
* **Manipulação dinâmica do DOM:** Filtro dinâmico na tabela de livros (atualização sem refresh).
* **Validação e confirmação:** Alertas para confirmação de exclusão, exibindo os dados retornados pela API antes de confirmar.
* **Personalização de usuário:** Uso do `localStorage` para salvar e manter o nome do usuário entre diferentes seções.

## Estilo
**Fonte utilizada:** Inter

## Melhorias Futuras
* Implantar o CSS no elemento select da Categoria