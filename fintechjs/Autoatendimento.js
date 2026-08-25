const diaDoMes = () => new Date().getDate();
console.log(diaDoMes());
const horaDoDia = () => new Date().getHours();
console.log(horaDoDia());
hello = () => console.log("Hello World!");
hello();
const somar = a => a + 2;
console.log(somar(2));

function Saudacao() {
    const horaDoDia = new Date().getHours();

    if (horaDoDia < 12) {
        console.log('Bom dia');
    } else if (horaDoDia < 18) {
        console.log('Boa tarde');
    } else {
        console.log('Boa noite');
    }
}