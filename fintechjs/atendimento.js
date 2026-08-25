// const fila = ["Luiza", "Ana", "Roberta"]

// console.log(`fila atual: ${fila}`)

// console.log(' ');

// function mostar() {

//     if (fila.length == 0) {
//         console.log('fila vazia!!');
//     } else {
//         console.log('Fila atual: ' + fila);

//     }

// }

// while (fila.length > 0) {
//     console.log('atendendo o cliente:' + fila[0]);
//     fila.shift()
//     mostar()
//     console.log(' ');
// }
// console.log("Fim da fila!!")


function adicionarCliente() {

    let nome = prompt("Digite o nome do cliente:");

    if (nome) {
        fila.push(nome);
    }
}


function atenderCliente() {

    if (fila.length > 0) {
        let clienteAtendido = fila.shift();

        alert("Atendendo o cliente: " + clienteAtendido);
    } else {
        alert("Fila vazia!");
    }
}