console.log("Claudio")
console.log(2917)
console.log('Meu nome e "Gabriel", são ,' , 8 ,"horas da noite")
// console.log("comentário")
//alert("oi")

let nome = "Gabriel";
var idade = 18;
const cpf = '122.398.535-25';
console.log("O cadastro do usúario é    "+ nome    +"   "+ idade +"  anos" + "   cpf"+ cpf)


const Empresa = "DataVault";
let endereco = "Rua das flores , 273";
//endereco =" rua dos crias";
console.log(endereco);
console.log(Empresa)
console.log(Empresa + "    " + endereco)

console.log( typeof (endereco) )// ver  o tipo da variavel = typeof


const Nome = "fabio";
const Idade = 30;
const Peso = 84;
const Altura  = 1.86;
let IMC ;
IMC = Peso / (Altura * Altura);
let nascimento;
nascimento = 2025 - 30;
console.log("Imc: "+ IMC); 
//console.log(`${nome}  tem ${idade} anos, pesa ${Peso} kg`);


const cadastro ={
 nome : "gabriel",
 idade : 18,
 matricula : 24378,
 aprovaçao: "true",
}
if(cadastro.aprovaçao ==="true"){

console.log(cadastro.aprovaçao  = "Aprovado ")

}
else{

console.log(cadastro.aprovaçao = "Reprovado")

}
const contamaxima = {
    num1 : 10,
    num2 : 30,
    num3 : 20,
    calculo(){
        return this.num1 + this.num2 + this.num3;
    } 
}
if(contamaxima.calculo() > 200){
    console.log("valor acima de 200")
}
else{
    console.log("valor abaixo de 200")
}

let contador = 1 ;
contador = contador + contador + contamaxima.num1 - contamaxima.num2 + contamaxima.num3 -2;// this
console.log(contador)
if( contador === 0 ) {

console.log("deu zero")

}
else{

    console.log("deu diferente de zero")

}
//alert("olá")
//window.confirm("Voce quer continuar?")
//window.prompt("digite um numero ") caixa de texto
if(window.prompt() === "10"){
    console.log("resultado e 10")
}
else{
    console.log("resultado diferente de 10 ")
}
// soma prompt
const somaprompt = parseInt(  window.prompt() )  + parseInt( window.prompt() ) 
console.log(parseFloat(somaprompt))


let VarA = "A"; // B
let VarB = "B"; // C
let VarC = "C"; // A
[VarA , VarB , VarC] = [VarB , VarC , VarA]
  
    console.log(VarB , VarA , VarC )

    let arrayfoda = [1,24,2,45,6,78,65,768,4,5]
console.log(arrayfoda[3])

let frase = "test de array";
console.log(frase.indexOf("a",4))
console.log(frase.lastIndexOf("a"))

console.log(frase.match(/[a-z]/g)) // g todas , sem g so a primeira
console.log(frase.search(/[r]/)) // retorna o index do caractere expecifico
console.log(frase.replace('test','Test'))
//console.log(frase.replace(/[r]/,'Test'))
console.log(frase.length) // tamannho do index
console.log(frase.slice(0 ,4))//fatiar string
console.log(frase.toUpperCase())// deixa maiusculo 

const nume = prompt("Digite seu nome:");
//document.body.innerHTML += `Seu nome é ${nume}<br>`;
console.log(nume.length);
console.log(nume[1]); 
console.log(nume.indexOf("a"));
console.log(nume.lastIndexOf("a"));
console.log(nume.match(/[a-z]/g));
console.log(nume.toUpperCase());
console.log(nume.toLowerCase());

let numero1 = 10
let numero2 = 20
let decimal  = 10.462798;
let numletra = "2";
let quant2= 0.1;
let quant1 = 0.7;
//conta = parseFloat(oa.toFixed(1) +ao.toFixed(1))
conta = ((quant1 * 100)+ (quant2 * 100)) / 100; // 0.8
console.log(conta)
console.log(numero1 + numero2) // 30
console.log(numero1.toString + numero2)
console.log(decimal.toFixed(2))// quandtidade de casas decimasis depois do ponto
const arraynum = [1,3.555443,5,6,6.734532,10]
console.log(Number.isInteger(numero1))// verificçao se um numero e inteiro
let contaerrada =numero1 * numletra
console.log(Number.isNaN(contaerrada))// verifica se e valido


let numberbinho = 19.74539;
let numberzinho = Math.floor(numberbinho) // arredonda pra baixo > 19
numberzinho = Math.ceil(numberbinho)// arredonda pra cima > 20
numberzinho= Math.round(numberbinho) // arredonda pro mais proximo > 20
console.log(Math.max(1,2,3,4,5,6,7,8,9,10)); // maior numero da sequencia
console.log(Math.min(1,2,3,4,5,6,7,8,9,10)) // menor numero da sequencia
const aleatorio = Math.random() * (10 - 5) + 5;// gera um numero aleatorio
console.log(Math.PI)// valor de pi
console.log(Math.pow(2 ,10))// potencia de 2 dois numeros
console.log(Math.random()) // numero aleattorio entre 0 e 1
console.log(numberzinho)

let testhtml = prompt("Digite um numero");
testhtml = Number(testhtml); // converti para numero
const entrega = document.getElementById("n1");
//document.getElementById("texto").innerHTML = "ahsdoagodiga";
const ttextto =document.getElementById("texto");
entrega.innerHTML = testhtml;
ttextto.innerHTML =`<p> Seu numero + 5 e:   ${testhtml + 5}.</p>`;
// peguei o valor do prompt , trasformei em number , validei ele pro "n1" e pro "texto" e somei o let testhtml + 5


ttextto.innerHTML = ` `;
ttextto.innerHTML =`<p> raiz quadrada e:   ${testhtml * testhtml}</p>`;
ttextto.innerHTML +=`<p> inteiro   ${testhtml }  ${Number.isInteger(testhtml)}</p>`;
ttextto.innerHTML +=`<p> arerenddondar pra baixo ${Math.floor(testhtml)}</p>`;
ttextto.innerHTML +=`<p> arerenddondar pra cima ${Math.ceil(testhtml)}</p>`;
ttextto.innerHTML +=`<p> duas casas decimais${testhtml.toFixed(2)}</p>`;


// array 

let arraynomes = ["gabriel","julio","marcelo","marcos","jorge", 1 ]
console.log(arraynomes[0] )//gabriel
// lembrar que array começa em 0
console.log(arraynomes.length)//6 
if(arraynomes[5] == Number.isInteger(arraynomes[5]) )
{
    console.log(true)
}
else{
    console.log(false)
}
 delete arraynomes[2]; // deletar o index 2 do array
if(arraynomes[2] == undefined)
{
    console.log("array 2 foi deletado")
    if(true)
    {
    console.log( arraynomes )
    } 
}
else{
    console.log("array 2 não foi deletado    "+ arraynomes)
}
console.log(arraynomes)
if(arraynomes[2] == undefined)
{
  arraynomes[2] = "Lucas";
}
else{

}
console.log(arraynomes)


// function

function fala(testando)
{
return console.log((`Boa Noite! ${testando}`))
}
fala("Mano");


let rararray = [1,3,4];
rararray[3] = 'Marcos';
rararray [4]='outro';
console.log(rararray) ;

const Cadastrar =
{
nome: prompt("digite seu nome"),
sobrenome: prompt("digite seu sobrenome"),
idade : prompt("digite sua idade")
};
console.log(
    Cadastrar.nome , 
    Cadastrar.sobrenome , 
    Cadastrar.idade
);
/*if(Cadastrar.nome !== undefined && Cadastrar.sobrenome !== undefined && Cadastrar.idade !== undefined )
{
    console.log("Seu cadastro não foi concluido")
}
else 
{
    console.log("Seu Cadastro foi concluido")
}

form.onsubmit = function(evento)
    {
     evento.preventDefault()
    };

*/


/* 
Comparação
> maior qie
>=  maior que ou igual a
<   menor que 
<= menor que ou iqual a 
==  iqualdade (valor)
=== iqualdade estrita (valor e tipo)
!=  diferente (valor)
!== diferente estrita (valor e tipo)
*/

let contaa = 10 >5;
conta = 10>= 10;
conta = 10 < 20;
conta = 10 <= 30;
conta = 10 == 10;
conta = 10 === "10";
conta = 10 != 10;
conta = 10 !== "10";


/*
operadores logicos 
&& -> e
|| -> ou 
! -> não
*/
let nim1 = 90.56
if(nim1 === Number.isInteger(nim1))
{
console.log("e inteiro");
}