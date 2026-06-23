let nomes = [' João', ' Thiago', ' Pedro', ' Judas',  ' Jesus', ' Rafael']

let nota1 = [6, 5, 7, 9, 10, 6]
let nota2 = [10, 6, 8, 10, 10, 6]

for (let cont = 0; cont <= (nomes.length - 1); cont ++){
    let media = (nota1[cont] + nota2[cont]) / 2
console.log("Média do aluno" + nomes[cont] + " é " + media)
}