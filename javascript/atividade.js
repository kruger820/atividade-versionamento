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

}
else desconto=0

let frete=0

if (resultado > 150)
    frete=0

else frete=15

let= valorFinal = resultado - desconto + frete;

console.log("Frete:", frete)
console.log("Valor Final:", valorFinal)

