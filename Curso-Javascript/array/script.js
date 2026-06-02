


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