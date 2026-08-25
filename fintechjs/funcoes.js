const clientes = ["Ricardo", "Laruea"];

function ola(nome) {
    console.log('boas vindas!');
}

for (cliente of clientes) {
    ola(cliente);
}