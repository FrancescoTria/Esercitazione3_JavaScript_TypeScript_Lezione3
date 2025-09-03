function greet(nome, saluto = 'Ciao') {
    console.log(`${saluto}, ${nome}!`);
}

// Esempio richiesto:
greet('Mario');           // stampa: Ciao, Mario!

// Altri esempi:
greet('Luca', 'Buongiorno'); // stampa: Buongiorno, Luca!
