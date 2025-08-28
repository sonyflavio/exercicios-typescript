import { Queue } from './fila';
import * as leia from'readline-sync'

const fila = new Queue <String>()

let continua: boolean = true
let opcao: number 



do{
    
    console.log(`
    ==================================
            SISTEMA DE FILA
    ==================================
     1 ➜ Adicionar Cliente na Fila
     2 ➜ Listar todos os Clientes
     3 ➜ Retirar Cliente da Fila
     0 ➜ Sair
    ==================================
    `);

    console.log("    Selecione a opção desejada: ") 
    opcao = leia.questionInt("    Digite: ")

    switch(opcao){

        case 0:
            continua = false

        case 1:
            let nome: string = leia.question("Digite o nome para inserir na fila: ")
            fila.enqueue(nome)
            console.log("Fila: \n")
            fila.printQueue

            console.log("Adicionando Cliente a fila")

            break

        case 2:
            console.log("Listando todos os Clientes na fila")
            fila.printQueue()
            let decisao = leia.question("Deseja continuar ? Sim/Nao: ").toLocaleLowerCase()
            if(decisao === "sim" || decisao === "s" ){
                continua
            }else if(decisao === "nao" || decisao === "n" ){
                continua = false
            }
                
            break
            
        case 3:
            console.log("Retirando a primeira pessoa da fila...")
            fila.dequeue()
            console.log("Fila atualizada:")
            fila.printQueue()
            break


        default:
            console.log("Opção inválida, tente novamente")

    }





}while(continua)
    console.log("Encerrando... \n")
    console.log("Obrigado por utilizar nosso sistema.")
