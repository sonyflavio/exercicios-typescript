
import readlinesync = require("readline-sync")

const numeros: Set<number> = new Set<number>()

console.log("Digite 10 números não repetidos:")

for(let i: number = 0; i < 10; i++){
    let pergunta: number = readlinesync.questionInt("Digite.: ")
    numeros.add(pergunta)
}

console.log("\nListar dados do Set:")


let ordenados = Array.from(numeros).sort((a, b) => a - b)
ordenados.forEach(ordem => console.log(ordem))