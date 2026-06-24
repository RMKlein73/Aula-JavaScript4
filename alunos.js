let alunos = ["Ana", "Bruno", "Carlos", "Daniela", "Eduardo"]
let notas = [9, 5, 7, 10, 4]

let destaque = 0
let bom = 0
let melhorar = 0

for (let num = 0; num < alunos.length ; num++) {
  let nome = alunos[num]
  let nota = notas[num]
  let classificacao = ""

  if (nota >= 8) {
    classificacao = "Destaque"
    destaque++
  } else if (nota >= 6 && nota <= 7) {
    classificacao = "Está bom"
    bom++
  } else {
    classificacao = "Precisa melhorar"
    melhorar++
  }

  let status = (nota >= 6) 
  ? "Aprovado" 
  : "Reprovado"

  console.log("Aluno: " + nome + " | Nota: " + nota + " | Classificação: " + classificacao + " | Status: " + status)
}

console.log("---Resumo da Turma--")
console.log("Destaques:", destaque)
console.log("Esta bom:", bom)
console.log("Precisa melhorar:", melhorar)