document.addEventListener('DOMContentLoaded', () => {
    limparCampos();
    obterLivros();
});

/*
  --------------------------------------------------------------------------------------
  Função para personalizar o nome do usuário
  --------------------------------------------------------------------------------------
*/
function salvarNome() {
    const nome = document.getElementById('input-nome').value;
    if (nome) {
        sessionStorage.setItem('nome_usuario', nome);
        mostraSecaoWelcome();
    }
}

function mostraSecaoWelcome() {
    const nomeSalvo = sessionStorage.getItem('nome_usuario');
    if (nomeSalvo) {
        document.getElementById('usuario').style.display = 'none';
        document.getElementById('welcome').style.display = 'flex';
        document.getElementById('welcome-texto-ola').innerText = `Olá, ${nomeSalvo}!`;
    } else {
        document.getElementById('usuario').style.display = 'flex';
        document.getElementById('welcome').style.display = 'none';
    }
}

mostraSecaoWelcome();

/*
  --------------------------------------------------------------------------------------
  Função para abrir as seções de Cadastro, Busca, Listagem, Remoção
  --------------------------------------------------------------------------------------
*/
function novoLivro() {
    document.getElementById('novo-cadastro').style.display = 'flex';
    document.getElementById('busca').style.display = 'none';
    document.getElementById('listar').style.display = 'none';
    document.getElementById('deletar').style.display = 'none';
}

function buscaLivro() {
    document.getElementById('busca').style.display = 'flex';
    document.getElementById('novo-cadastro').style.display = 'none';
    document.getElementById('listar').style.display = 'none';
    document.getElementById('deletar').style.display = 'none';
}

function removeLivro() {
    document.getElementById('deletar').style.display = 'flex';
    document.getElementById('novo-cadastro').style.display = 'none';
    document.getElementById('busca').style.display = 'none';
    document.getElementById('listar').style.display = 'none';
}

function listaLivro() {
    document.getElementById('listar').style.display = 'flex';
    document.getElementById('novo-cadastro').style.display = 'none';
    document.getElementById('busca').style.display = 'none';
    document.getElementById('deletar').style.display = 'none';
}

/*
  --------------------------------------------------------------------------------------
  Função para mostrar a lista de livros via requisição GET
  --------------------------------------------------------------------------------------
*/
function obterLivros() {
    fetch('http://127.0.0.1:5000/livros')
        .then(response => response.json())
        .then(dados => {
            console.log("O que chegou do Flask:", dados);
            gerarTabela(dados.livros);
        })
        .catch(erro => console.error("Erro no carregamento", erro));
}

function gerarTabela(livros) {
    const tbody = document.getElementById('tabela-corpo');
    tbody.innerHTML = "";
    // verifica se a lista está vazia
    if (!livros || livros.length === 0) {
        tbody.innerHTML = "<tr><td colspan='8'>Nenhum livro cadastrado</td></tr>"
        return;
    }
    // cria as linhas da tabela
    livros.forEach(livro => {
        const linha = document.createElement('tr');
        linha.innerHTML =
            `<td class="col-capa">
                <img src="${livro.imagem_capa}" alt="Capa de ${livro.titulo}" class="capa-img">
            </td>
            <td class="col-titulo">${livro.titulo}</td>
            <td>${livro.autor}</td>
            <td>${livro.editora}</td>
            <td>${livro.ano}</td>
            <td>${livro.edicao}</td>
            <td>${livro.categoria}</td>
            <td>${livro.isbn}</td>`
        tbody.appendChild(linha);
    });
}

/*
  --------------------------------------------------------------------------------------
  Chamada da função para carregamento inicial dos dados
  --------------------------------------------------------------------------------------
*/
obterLivros();

/*
  --------------------------------------------------------------------------------------
  Função para colocar um item na lista do servidor via requisição POST
  --------------------------------------------------------------------------------------
*/
function postLivro(formData) {
    let url = 'http://127.0.0.1:5000/livro';

    fetch(url, {
        method: 'POST',
        body: formData
    })
        .then((response) => {
            if (response.ok) {
                alert("Livro cadastrado com sucesso");
                limparCampos();
                obterLivros();
                document.getElementById('listar').style.display = 'flex';
                document.getElementById('novo-cadastro').style.display = 'none';
            } else {
                alert("Erro ao cadastrar livro");
            }
        })
        .catch((error) => {
            console.error('Error:', error);
        });
}

function cadastraNovoLivro() {
    console.log("Botão clicado! Iniciando processo de cadastro...");

    const inputIsbn = document.getElementById('novo-isbn');
    const inputTitulo = document.getElementById('novo-titulo');
    const inputAutor = document.getElementById('novo-autor');
    const inputEditora = document.getElementById('novo-editora');
    const inputAno = document.getElementById('novo-ano');
    const inputEdicao = document.getElementById('novo-edicao');
    const inputCategoria = document.getElementById('novo-categoria');
    const inputCapa = document.getElementById('novo-capa');

    const formData = new FormData();

    formData.append('isbn', inputIsbn.value);
    formData.append('titulo', inputTitulo.value);
    formData.append('autor', inputAutor.value);
    formData.append('editora', inputEditora.value);
    formData.append('ano', inputAno.value);
    formData.append('edicao', inputEdicao.value);
    formData.append('categoria', inputCategoria.value)
    if (inputCapa.files.length > 0) {
        formData.append('imagem_capa', inputCapa.files[0].name);
    } else {
        formData.append('imagem_capa', '../static/images/default.jpg');
    }

    console.log("Dados coletados, enviando para o postItem...");

    // Exibir o conteúdo do FormData no console
    for (let pair of formData.entries()) {
        console.log(pair[0] + ': ' + pair[1]);
    }

    postLivro(formData);
}

/*
  --------------------------------------------------------------------------------------
  Função para buscar, por título ou autor, um livro na lista via requisição GET
  --------------------------------------------------------------------------------------
*/
function buscarLivro() {
    const titulo = document.getElementById('busca-titulo').value;
    const autor = document.getElementById('busca-autor').value;
    const url = `http://127.0.0.1:5000/livro?titulo=${titulo}&autor=${autor}`;

    fetch(url, {
        method: 'GET'
    })
        .then((response) => {
            if (response.ok) {
                return response.json();
            } else {
                alert("Nenhum livro encontrado.");
                return null;
            }
        })
        .then((data) => {
            if (data) {
                document.getElementById('listar').style.display = 'flex';
                document.getElementById('busca').style.display = 'none';
                limparCampos();
                gerarTabela(data.livros);
            }
        })
        .catch((error) => {
            console.error('Erro ao buscar:', error);
        });
}
/*
  --------------------------------------------------------------------------------------
  Função para remover, pelo ISBN, um livro da lista via requisição DELETE
  --------------------------------------------------------------------------------------
*/
// confirmando o título para remoção
function confirmarLivro() {
    const isbnInput = document.getElementById('busca-isbn').value;
    const urlBusca = `http://127.0.0.1:5000/livro?isbn=${isbnInput}`;

    fetch(urlBusca, {
        method: 'GET'
    })
        .then((response) => {
            if (!response.ok) throw new Error("ISBN não encontrado");
            return response.json();
        })
        .then(data => {
            const livro = data.livros[0];
            if (confirm(`Deseja remover este livro?\n\nISBN: ${livro.isbn}\nTítulo: ${livro.titulo}`)) {
                deletarLivro(isbnInput);
            }
        })
        .catch(error => alert("Erro: ISBN não encontrado"));
}

// remoção do livro
function deletarLivro(isbn) {
    const url = `http://127.0.0.1:5000/livro?isbn=${isbn}`;

    fetch(url, {
        method: 'DELETE'
    })
        .then((response) => {
            if (response.ok) {
                alert("Livro removido com sucesso");
                limparCampos();
                obterLivros();
                document.getElementById('listar').style.display = 'flex';
                document.getElementById('deletar').style.display = 'none';
            } else {
                alert("Erro ao remover o livro");
            }
        })
        .catch((error) => {
            console.error('Erro ao remover', error);
        });
}

/*
  --------------------------------------------------------------------------------------
  Função para limpar os campos
  --------------------------------------------------------------------------------------
*/

function limparCampos() {
    const inputs = document.querySelectorAll('.campo');
    inputs.forEach(input => {
        input.value = "";
    });
}