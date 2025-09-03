const libri = [
    { titolo: "Il nome della rosa", autore: "Umberto Eco", pagine: 512 },
    { titolo: "1984", autore: "George Orwell", pagine: 328 },
    { titolo: "Il barone rampante", autore: "Italo Calvino", pagine: 264 }
];

// Stampa solo i titoli
for (const libro of libri) {
    console.log(libro.titolo);
}
