function suma(num1, num2) {
    return num1 + num2;
}

function resta(num1, num2) {
    return num1 - num2;
}

function multiplicacion(num1, num2) {
    return num1 * num2;
}

function division(num1, num2) {
    return num1 / num2;
}

function calc(num1, num2, callback) {
    return callback(num1, num2);
}
console.log(calc(6, 1, division));


setTimeout(function () {
    console.log("Hola JavaScript");
}, 4000);

function saludar(name) {
    console.log(`Hola ${name}`);
}

setTimeout(saludar, 3000, "Camilo");