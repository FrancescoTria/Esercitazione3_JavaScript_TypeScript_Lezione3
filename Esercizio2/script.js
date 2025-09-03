const auto = { marca: 'Fiat', modello: 'Panda' };

console.log("Pre aggiornamento: ", auto);

const autoAggiornata = { ...auto, anno: 2024 };
console.log("Post aggiornamento:", autoAggiornata);
