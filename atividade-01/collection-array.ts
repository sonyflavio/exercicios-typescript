import readlinesync = require("readline-sync")

let cores: Array<string> = new Array<string>()


for(let i: number = 0; i < 5; i++){

    
    let pergunta: string = readlinesync.question("Digite as cores: ")
    cores.push(pergunta)
}

cores.forEach(cor => console.log(cor) )
console.log("\n")
cores.reverse().forEach(cor => console.log(cor))