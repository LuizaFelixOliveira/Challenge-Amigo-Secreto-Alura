//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let amigos = [];

function adicionarAmigo() {
    let nome = document.getElementById("amigo").value.trim(); // Usando trim para remover espaços
    if (nome) {
        // Verifica se o nome já está na lista
        if (amigos.includes(nome)) {
            alert(`O amigo de nome ${nome} já foi listado.`);
        } else {
            amigos.push(nome);
            listaAmigos(amigos);
            document.getElementById("amigo").value = ""; // Limpa o campo de entrada
        }
    } else {
        alert("Digite um nome válido!");
    }
}

function listaAmigos(amigos) {
    const div = document.getElementById('listaAmigos');
    div.innerHTML = ""; // Limpa a lista antes de adicionar
    amigos.forEach(amigo => {
        const listadeAmigos = document.createElement('li');
        listadeAmigos.textContent = amigo; // Adiciona o nome do amigo
        div.appendChild(listadeAmigos);
    });
}

function sortearAmigo() {
    let numAmigo = amigos.length;
    if (numAmigo > 0) {
        let num = Math.floor(Math.random() * numAmigo);
        let nomeSorteado = amigos[num];
        document.getElementById("resultado").innerHTML = `O nome do seu amigo sorteado é ${nomeSorteado}`;
    } else {
        alert("Adicione ao menos um nome na lista para você poder sortear.");
    }
}
