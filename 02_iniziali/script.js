/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */

const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];


// Dichiara la funzione qui.
function indexArray(nameArray) {
const newArray = []
for (let index = 0; index < nameArray.length; index++) {
    const element = nameArray[index];
    let firstIndex =  element[0];
    newArray.push(firstIndex)
}
return newArray
}
    // Invoca la funzione qui e stampa il risultato in console
const  initialsResult= indexArray(names)
console.log(initialsResult)


    //Risultato atteso: ["A", "L", "M", "A", "G", "A"]


