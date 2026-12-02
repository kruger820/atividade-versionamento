//primeira entrega

let precoUnitario=35;
let quantidadeComprada=4

console.log("Preço unitario:", precoUnitario)
console.log("Quantidade Comprada:", quantidadeComprada)

let resultado = precoUnitario * quantidadeComprada;
console.log("Valor da Compra:", resultado)

let desconto=0;

if (resultado >100){
    desconto = resultado * 0.10;
console.log("Desconto Apicado:", desconto)
console.log("Valor Final:", resultado * 0.90)
}
else desconto=0

