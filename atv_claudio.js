function calculo_IMC(peso,altura){
    var conta 

    return conta = peso/((altura/100)**2)
}

let pede_kg = parseFloat(prompt("Digite o peso em Kg: "))
let pede_altura = parseFloat(prompt("Digite a altura em cm: "))
let nome = prompt("Digite seu nome: ")

let imc = calculo_IMC(pede_kg, pede_altura)

function classifica_IMC(imc){
    if (imc<16){
        return 'Baixo peso, muito grave'
    }
    else if (imc>=16 && imc<=16.99){
        return 'Baixo peso, grave'
    }
    else if (imc>=17 && imc<=18.49){
        return 'Baixo peso'
    }
    else if (imc>=18.50 && imc<=24.99){
        return 'Peso normal'
    }
    else if (imc>=25 && imc<=29.99){
        return 'Sobrepeso'
    }
    else if (imc>=30 && imc<=34.99){
        return 'Obesidade grau I'
    }
    else if (imc>=35 && imc<=39.99){
        return 'Obesidade grau II'
    }
    else  {
        return 'Obesidade grau III'
    }
    
}

console.log(`${nome} , seu IMC é: ${imc.toFixed(2)} , classificado como: ${classifica_IMC(imc)}`)
//_______________________________________________________________________________________________________________

var idade = (prompt("Qual a idade do elemento? "))
var name_ = (prompt("Qual o nome do elemento? "))

function calcula_faixa_etaria(idade){
    if (idade>=0 && idade<15){
        return 'é uma criança'
    }
    else if (idade>=15 && idade<30){
        return 'é um jovem'
    }
    else if (idade>=30 && idade<60){
        return ' é um adulto'
    }
    else {
        return 'é um macaco veio'
    }
}

console.log(`O elemento ${name_} é: ${calcula_faixa_etaria(idade)} `)
//_________________________________________________________________________________________________________________

let notas=[]
let pesos=[]

while (notas.length!=3 && pesos.length!=3){
    nota_input = (prompt("Digite as notas, uma de cada vez e então aperte Enter. "))
    peso_input = prompt("Digite as pesos, um de cada vez. ")
    notas.push(parseFloat(nota_input))
    pesos.push(parseFloat(peso_input))
    console.log(`${notas.length} `)
}



function media_ponderada(notas, pesos){
    return ((pesos[0] * notas[0]) + (pesos[1] * notas[1]) + (pesos[2]*notas[2])) / (pesos[0]+pesos[1]+pesos[2])
    
}

let BigBoss = media_ponderada(notas,pesos)
let classificacao = ("F")

function classifica_notas(BigBoss){
    if (BigBoss <=5) {
        return classificacao
    }
    else if (BigBoss >=5.1 && BigBoss <=6) {
        
        return classificacao=("E")
    } else if (BigBoss >=6.1 && BigBoss <=7) {
        
        return classificacao=("D")
    }
    else if (BigBoss >=7.1 && BigBoss <=8) {
        
        return classificacao=("C")
    }
    else if (BigBoss >=8.1 && BigBoss <=9) {
        
        return classificacao=("B")
    }
    else {
        
        return classificacao=("A")
    }
}



console.log(`A média ponderada é de: ${BigBoss.toFixed(2)} e a classificação é ${classifica_notas(BigBoss)}`)
//_______________________________________________________________________________________________________________________

const distanciaKm = parseFloat(prompt("Informe a distância em quilômetros:"));
const qtdPecas = parseInt(prompt("Informe a quantidade de peças:"));
const regiaoNum = parseInt(prompt("Informe a região (1-Sul, 2-Sudeste, 3-Centro-oeste):"));
const querRastreamento = prompt("Deseja rastreamento? (S/N)");
const valorCombustivel = parseFloat(prompt("Informe o valor do litro do combustível:"));

let taxaRastreamento = 0;
let valorFretePecas = 0;
const valorFreteKm = distanciaKm * valorCombustivel;
let valorBasePeca = 0;
let descontoPeca = 0;

if (querRastreamento.toUpperCase() === 'S') {
    taxaRastreamento = 200.00;
}

if (regiaoNum === 1) { 
    valorBasePeca = 1.00;
    descontoPeca = 0.10;
} else if (regiaoNum === 2) { 
    valorBasePeca = 1.20;
    descontoPeca = 0.12;
} else if (regiaoNum === 3) { 
    valorBasePeca = 1.30;
    descontoPeca = 0.13;
}

if (qtdPecas <= 1000) {
    valorFretePecas = qtdPecas * valorBasePeca;
} else {
    const pecasExcedentes = qtdPecas - 1000;
    const valorPecaComDesconto = valorBasePeca * (1 - descontoPeca);
    valorFretePecas = (1000 * valorBasePeca) + (pecasExcedentes * valorPecaComDesconto);
}

const totalFrete = taxaRastreamento + valorFretePecas + valorFreteKm;

console.log(`Taxa do rastreamento: ${taxaRastreamento.toFixed(2)}`);
console.log(`Valor do frete pelas peças: ${valorFretePecas.toFixed(2)}`);
console.log(`Valor do frete por quilômetro: ${valorFreteKm.toFixed(2)}`);
console.log(`Total do frete: ${totalFrete.toFixed(2)}`);
//______________________________________________________________________________________________

// ALGORITMO FolhaDePagamento
// DECLARE
//     codigo, horasTrabalhadas: INTEIRO
//     turno, categoria: CARACTERE
//     salarioMinimo, valorHora, salarioInicial, auxilioAlimentacao, salarioFinal: REAL

// INICIO
//     ESCREVA "Digite o código do funcionário:"
//     LEIA codigo
    
//     ESCREVA "Digite o número de horas trabalhadas:"
//     LEIA horasTrabalhadas
    
//     ESCREVA "Digite o turno (M, V ou N):"
//     LEIA turno
    
//     ESCREVA "Digite a categoria (F ou G):"
//     LEIA categoria
    
//     ESCREVA "Digite o valor do salário mínimo estadual:"
//     LEIA salarioMinimo
    
    
//     SE (categoria = 'G') ENTAO
//         valorHora <- salarioMinimo * 0.04
//     SENAO 
//         SE (turno = 'N') ENTAO
//             valorHora <- salarioMinimo * 0.02
//         SENAO 
//             valorHora <- salarioMinimo * 0.01
//         FIMSE
//     FIMSE
    
    
//     salarioInicial <- horasTrabalhadas * valorHora
    
    
//     SE (salarioInicial <= 800.00) ENTAO
//         auxilioAlimentacao <- salarioInicial * 0.25
//     SENAO SE (salarioInicial <= 1200.00) ENTAO
//         auxilioAlimentacao <- salarioInicial * 0.20
//     SENAO
//         auxilioAlimentacao <- salarioInicial * 0.15
//     FIMSE
    
//     salarioFinal <- salarioInicial + auxilioAlimentacao
    

//     ESCREVA "Código do funcionário: ", codigo
//     ESCREVA "Horas trabalhadas: ", horasTrabalhadas
//     ESCREVA "Valor da hora trabalhada: ", valorHora
//     ESCREVA "Salário inicial: ", salarioInicial
//     ESCREVA "Auxílio-alimentação: ", auxilioAlimentacao
//     ESCREVA "Salário final: ", salarioFinal
    
// FIM_ALGORITMO


//__________________________________________________________________________________________________
const num1 = parseFloat(prompt("Digite o primeiro número:"));
const operacao = prompt("Digite a operação ('soma' ou 'subtração'):");
const num2 = parseFloat(prompt("Digite o segundo número:"));

function calculo(n1, n2, op) {
    if (op.toLowerCase() === 'soma') {
        return n1 + n2;
    } else if (op.toLowerCase() === 'subtração') {
        return n1 - n2;
    } else {
        return "Operação inválida";
    }
}

const resultado = calculo(num1, num2, operacao);
console.log(`O resultado é: ${resultado}.`);
//__________________________________________________________________________________________________

const dataInput = prompt("Digite uma data no formato dd/mm/aaaa:");

const partesData = dataInput.split('/');
const dia = partesData[0];
const mesNum = partesData[1];
const ano = partesData[2];

let mesExtenso;

switch (mesNum) {
    case '01': mesExtenso = "janeiro"; break;
    case '02': mesExtenso = "fevereiro"; break;
    case '03': mesExtenso = "março"; break;
    case '04': mesExtenso = "abril"; break;
    case '05': mesExtenso = "maio"; break;
    case '06': mesExtenso = "junho"; break;
    case '07': mesExtenso = "julho"; break;
    case '08': mesExtenso = "agosto"; break;
    case '09': mesExtenso = "setembro"; break;
    case '10': mesExtenso = "outubro"; break;
    case '11': mesExtenso = "novembro"; break;
    case '12': mesExtenso = "dezembro"; break;
    default: mesExtenso = "mês inválido"; break;
}

console.log(`${dia} de ${mesExtenso} de ${ano}`);