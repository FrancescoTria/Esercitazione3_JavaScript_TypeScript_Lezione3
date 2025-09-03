# Esercizi – JavaScript Lezione 3

## 1) Oggetto studente
Crea un oggetto studente con le proprietà `nome, età e corsi` (array di stringhe). Stampa in console il nome e il numero di corsi.

## 2) Aggiungere proprietà
Dato un oggetto automobile con marca e modello, aggiungi la proprietà anno e poi stampalo in console.
`const auto = { marca: 'Fiat', modello: 'Panda' };`

## 3) Array di oggetti
Crea un array di 3 oggetti libro (titolo, autore, pagine). Scrivi un ciclo `for...of` che stampa i titoli.

## 4) Parametri di default
Scrivi una funzione `greet(nome, saluto='Ciao')` che stampi `'Ciao, Mario!'` se chiamo `greet('Mario')`.

## 5) Rest parameters
Scrivi una funzione `somma(...numeri)` che calcola la somma di tutti i parametri passati.
`console.log(somma(2,3,5)); // 10`

## 6) Funzione pura
Scrivi una funzione pura `quadrato(n)` che restituisce il quadrato di n.

## 7) Return multiplo
Scrivi una funzione `dividi(a, b)` che ritorna un oggetto con risultato e resto della divisione intera.
`console.log(dividi(7,2)); // { risultato: 3, resto: 1 }`

## 8) File separati (concettuale)
Crea due file: utils.js e main.js.
In utils.js scrivi una funzione `calcolaMedia(arrayNumeri)`.
In main.js importala e usala per stampare la media di `[5,7,9]`
// utils.js
`export function calcolaMedia(arr) { ... }`

// main.js
`import { calcolaMedia } from './utils.js';`

