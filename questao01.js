const readLine = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");
const formasDePagamento = ["Pix","Cartão","Dinheiro",];
const readline = readLine.createInterface({ input, output });
const armazem = [
  { nome: "telefone",preco: 500, opcaoAdicionada: "+1 telefone",},
  { nome: "laptop", preco: 1000, opcaoAdicionada: "+1 laptop" },
  { nome: "caneta", preco: 2, opcaoAdicionada:"+1 caneta"},
  { nome: "caderno", preco: 14, opcaoAdicionada:"+1 caderno"},
  { nome: "AK47", preco: 941, opcaoAdicionada:"+1 arma"},
  { nome: "caixa de papel", preco: 1, opcaoAdicionada:"+1 caixa"}

];

let carrinho = {}, ad = "", vt = 0;

armazem.forEach((e, i, a) => {
  if (i === 0) { ad = `${ad}//////////\n`}; ad = `${ad}\nItem N: ${i + 1}\nNome: ${e.nome}\nPreço: ${e.preco}BRL\n//////////`; 
});

let perguntas = {
  inicial: `Bem vindo a calculadora de compras.\nOs seguintes itens estão disponíveis:\n${ad}`,
  subText: "Digite o número do item a ser adicionado ao carrinho, F para finalizar a compra ou C para ver o carrinho.\nInsira a opção:"
};

//readline.question(`${perguntas.inicial}\n${perguntas.subText} `).then((event) => {});
readline.prompt()
console.log(`${perguntas.inicial}\n${perguntas.subText} `)

readline.on("line", (event)=>{
        console.log(event);
    console.log(typeof event)
  if(!Number.isNaN(Number(event))){
      console.clear();
      console.log("");
      if(Number(event) > armazem.length){
        console.log("Opção não reconhecida, por favor tente novamente.");
        console.log(`${perguntas.inicial}\n${perguntas.subText}`)
      }
      if(carrinho[armazem[Number(event -1)].nome] === undefined){
          carrinho[armazem[Number(event -1)].nome] = {quantidade: 1, valor: armazem[Number(event -1)].preco}; readline.prompt()
        }else{
            carrinho[armazem[Number(event -1)].nome].quantidade = carrinho[armazem[Number(event -1)].nome].quantidade+1; readline.prompt()
        }
        console.log(`${armazem[Number(event -1)].opcaoAdicionada} (total:${carrinho[armazem[Number(event -1)].nome].quantidade})`);
        console.log(`${ad}\n${perguntas.subText}`)
  }else{
      switch (event.toLowerCase()) {
        case "f":
            Object.keys(carrinho).forEach((e)=>{vt += carrinho[e].quantidade * carrinho[e].valor})
            console.clear()
            console.log("")
            console.log(`O valor total da compra foi: ${vt} ${vt > 200? `e após os descontos ficou ${vt * 0.9}`:"sem descontos."}`)
            console.log("Escolha o metodo de pagamento (com pix há +5% de desconto acumulativo): ")
            formasDePagamento.forEach((e)=>{console.log(e)})
            readline.prompt()
            vt=0
            break;
        case "c":
            console.clear()
            console.log("")
            console.table(carrinho)
            Object.keys(carrinho).forEach((e)=>{vt += carrinho[e].quantidade * carrinho[e].valor})
            console.log(`Valor total sem descontos: ${vt}`)
            console.log(`${ad}\n${perguntas.subText}`)
            readline.prompt()
            vt = 0
            break;
        case "s":
            console.clear()
            console.log("")
            console.log("Pagamento confirmado, obrigado!");
            readline.close()
            return;
            break;
        case "n":
            console.clear()
            console.log("")
            console.log("Pagamento cancelado.")
            console.log(`${ad}\n${perguntas.subText}`)
            readline.prompt()
            break;   
        case "pix":
            Object.keys(carrinho).forEach((e)=>{vt += carrinho[e].quantidade * carrinho[e].valor})
            console.clear()
            console.log("")
            console.log(`O valor final é: ${ vt > 200? vt * 0.9 * 0.95 : vt * 0.95}`)
            console.log("Confirmar pagamento com Pix? (S/N)")
            readline.prompt()
            vt = 0
            break;
        case "cartão":
        case "cartao":
            Object.keys(carrinho).forEach((e)=>{vt += carrinho[e].quantidade * carrinho[e].valor})
            console.clear()
            console.log("")
            console.log(`O valor final é: ${ vt > 200? vt * 0.9: vt}`)
            console.log("Confirmar pagamento com cartão? (S/N)")
            readline.prompt()
            vt = 0
            break;
        case "dinheiro":
            Object.keys(carrinho).forEach((e)=>{vt += carrinho[e].quantidade * carrinho[e].valor})
            console.clear()
            console.log("")
            console.log(`O valor final é: ${ vt > 200? vt * 0.9 : vt}`)
            console.log("Confirmar pagamento com dinheiro? (S/N)")
            readline.prompt()
            vt = 0
            break;
        default:
            console.clear();
            console.log("");
            console.log("Opção não reconhecida, por favor tente novamente.")
            console.log(`${perguntas.inicial}\n${perguntas.subText}`)
            readline.prompt()
            break;
    }
  }
  
})
