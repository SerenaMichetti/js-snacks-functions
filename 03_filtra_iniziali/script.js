/* Scrivi una funzione che accetti un'array di stringhe e una lettera e restituisca un array contenente solo le parole che iniziano con quella lettera */

const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];
const startingLetter = 'L'

// Dichiara la funzione qui.

function filterInitial(words, initial) {
    const filteredLetter = words.filter(word => {
        return word[0].toUpperCase() === initial.toUpperCase();
    })
    return filteredLetter;
}

// Invoca la funzione qui e stampa il risultato in console
const resultL = filterInitial(names, startingLetter);
console.log(resultL)


//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]