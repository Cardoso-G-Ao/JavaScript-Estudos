const verdade = true;

let nome = 2 // let, const tem escopo de bloco , um esta dentro e outro fora do if (são variaveis diferentes)
//let nome2 = 21// da erro
var nome2 = 3 
if(verdade)
{
    let nome = 1
    const verdade = false;// redeclarei a variavel
    console.log(nome , nome2 , verdade)
}

let a =  "A";
let b =  "B";
let  c =  "C";

const array = ["C","A","B"] ;
[a , b ,c] = array;

console.log(array)
console.log(a ,b , c)

const numeros  = [1,2,3,4,5,6,7,8,9];
const arraydoarray = [[1,2 ,3],[4,5,6],[7,8,9]]
const[first , two , three, ...resto] = numeros;
console.log(resto)
const [lista1 , lista2 , lista3] = arraydoarray
console.log(arraydoarray[1][2])// 6
console.log(lista1[2])


