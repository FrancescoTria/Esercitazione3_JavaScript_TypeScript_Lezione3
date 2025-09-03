function dividi(a, b) {
    const resto = a % b;
    const risultato = (a - resto) / b; // divisione intera verso 0
    return { risultato, resto };
}

console.log(dividi(7, 2)); 