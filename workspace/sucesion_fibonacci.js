// Sucesión de Fibonacci - primeros 20 números
const fibonacci = [0, 1];

// Generar los primeros 20 números de Fibonacci
for (let i = 2; i < 20; i++) {
    fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
}

// Mostrar los números separados por comas
console.log(fibonacci.join(', '));

// También podemos exportar el array si se necesita para otros módulos
module.exports = fibonacci;