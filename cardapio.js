let codigo = 2
let quantidade = 3

let nome = ""
let mensagem = ""

switch (codigo) {
    case 1:
        nome = "Pizza"
        mensagem = "Pedido tradicional"
        break
    case 2:
        nome = "Hambúrguer"
        mensagem = "Pedido tradicional"
        break
    case 3:
        nome = "Salada"
        mensagem = "Pedido saudável"
        break
    case 4:
        nome = "Refrigerante"
        mensagem = "Bebida escolhida"
        break
    default:
        nome = "Produto inválidado"
        mensagem = "Erro de processamento."
}

let categoria = (codigo === 4) 
? "Bebida escolhida" 
: "Alimento escolhido"

if (codigo < 1 || codigo > 4) {
    categoria = "Opção incorreta"
}

console.log("---Resumo do pedido---")
console.log("Produto: " + nome + " | Quantidade: " + quantidade)
console.log("Categoria: " + categoria)
console.log("Nota: "+ mensagem)