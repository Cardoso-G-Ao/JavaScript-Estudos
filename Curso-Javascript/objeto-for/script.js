const pessoa = {
    cadastro:
    {
    nome:"Gabriel",
    sobrenome:"Cardoso",
    idade: 30,
    },
    endereco:
    {
  rua: 'Dom Prudencio',
  numero: 695
    }
}

//let valor =[pessoa.nome , pessoa.sobrenome , pessoa.idade]
const nomecompleto = pessoa.nome +  pessoa.sobrenome 
console.log(nomecompleto)
//console.log( valor[0] +   valor[1]+ valor[2])

const {
    endereco: {rua , numero} , endereco 
} = pessoa

const{
 cadastro: {nome , sobrenome , idade  },cadastro
} = pessoa
//const{
//    cadastro : {nome, ...resto},cadastro
//}= pessoa
console.log(rua , numero , endereco)
//console.log(resto)
console.log(nome , sobrenome , idade , cadastro)

// for

for (let i = 0; i <= 50; i ++) // i = index
{
let par = i % 2 === 0;
if(par === true )
{
  par = "Par"
}
else
{
  par = "Impar"
}
//console.log(`Linha  ${i} , ${par}`)
}
const frutas = ['Abacaxi','Banana','Melancia','Mamão','Morango','Uva','Maça'];
for(let i = 0; i < frutas.length; i++)
{
  console.log(`indice: ${i} fruta: ${frutas[i]}`)
}

const elementos =[
{tag : 'p' , texto:'frase 1'},
{tag : 'div' , texto:'frase 2'},
{tag : 'footer' , texto:'frase 3'},
{tag : 'section' , texto:'frase 4'}
];
console.log(elementos)
exibir = document.querySelector('.container');
const div = document.createElement('div');

for(i = 0 ; i < elementos.length ; i ++)
{
  let {tag , texto} = elementos[i];
  let tagfeita = document.createElement(tag)
  let textofeito = document.createTextNode(texto)
  tagfeita.appendChild(textofeito); // filho
  //tagfeita.innerText = texto;
  div.appendChild(tagfeita);  
}
exibir.appendChild(div);