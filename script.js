
//Nosso Herói passaram por uma avaliação de seu ranking baseado em seu desempenho em batalhas.
//Aqui será calculado seu saldo de vitórias - derrotas e seu nível baseado somente em suas vitórias.

let quantVitorias = 45
let quantDerrotas = 28


function calculate(quantVitorias, quantDerrotas){
   let saldoVitorias = quantVitorias - quantDerrotas
   let nivelDoHeroi = ""

    if (quantVitorias <= 10){
        nivelDoHeroi= "FERRO"
    }else if (quantVitorias <= 20){
        nivelDoHeroi = "BRONZE"
    }else if(quantVitorias <= 50){
        nivelDoHeroi = "PRATA"
    }else if (quantVitorias <= 80){
        nivelDoHeroi = "OURO"
    }else if (quantVitorias <= 90){
        nivelDoHeroi = "DIAMANTE"
    }else if (quantVitorias <= 100){
        nivelDoHeroi = "LENDÁRIO"
    }else{
        nivelDoHeroi = "IMORTAL"
    }


   return `O Herói tem de saldo de ${saldoVitorias} e está no nível de ${nivelDoHeroi}`
}

console.log(calculate(quantVitorias, quantDerrotas))




