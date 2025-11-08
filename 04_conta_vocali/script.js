/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';


// Dichiara la funzione qui.
function selectVowel(text){
    let countVowel= 0;
    const vowels = 'aeiou';
    for (let i = 0; i < text.length; i++) {
        const element = text[i].toLowerCase();
        if (vowels.includes(element)){
            countVowel++;
        } 
    }
    return countVowel
}

// Invoca la funzione qui e stampa il risultato in console
const result = selectVowel(word);
console.log(result)


//Risultato atteso se si passa 'javascript': 3 (a, a, i)