// parametros da função 
 function funcao(a, b, c,d , e, f, g,h,i)
 {
 // console.log(arguments[10])
  let total = 0;
  for(let argumento of arguments)
  {
    total += argumento;
  }
  console.log(total , a , b, c, d , e , f , g, h , i)
 }
 funcao(1,2,3,4,5,6,7,8,9);

function funcaoB(a, b, c,d , e, f)
 {
 // console.log(arguments[10])
    console.log(a, b, c,d , e, f )
 }
 funcaoB(1,2,3,4);


 function funcaoC(a, b = 2, c = 5)
 {
 // console.log(arguments[10])
    console.log(a +b + c )
 }
 funcaoC(2);

  function funcaoResto(inicial , final , ...resto )
 {
 // console.log(arguments[10])
    console.log(inicial , final , resto )
 }
 funcaoResto(2, 3 , 7,6,6,6,6,6);


function pessoa({nome , sobrenome , idade})
{
  console.log(nome , sobrenome, idade )
}
let cadastro =
{
nome:'Roberto' , 
sobrenome:'Carlos' ,
idade: 180
}
pessoa(cadastro)

Nome = document.querySelector('.nome');
Sobrenome = document.querySelector('.sobrenome');
Idade =document.querySelector('.idade');
Cpf =document.querySelector('.cpf');
Estado_civil = document.querySelector('.estado_civil');
Cidade =document.querySelector('.cidade');
 Rua = document.querySelector('.rua');
Numero = document.querySelector('.numero');
Cadastrar = document.querySelector('.cadastrar');

//   function CriarConta(nome , sobrenome , idade ,cpf , estado_civil , cidade , rua , numero )
//  {
//     console.log(nome , sobrenome , idade ,cpf , estado_civil , cidade , rua , numero) 
//  }

Cadastrar.addEventListener('click' ,function(){
   let InfoCadastro = 
   {
     InfoBasica:
     {
      nome: Nome.value,
      sobrenome: Sobrenome.value,
      idade: Idade.value
     },
     InfoSensivel:
     {
      cpf: Cpf.value, 
      estado_civil: Estado_civil.value
     },
     Endereco:
     {
      cidade: Cidade.value,
      rua: Rua.value,
      numero: Numero.value
     }
   }
   
console.log(InfoCadastro)


}); 



//  function Devolver()
//  {
//     const lista = document.createElement('p');
//     lista.setAttribute('class' , 'ItemCadastro')
//  }



function teste(operador, valor1, ...valorResto)
{
   for(let inicial of valorResto)
   {
      if(operador === '+')valor1 += inicial;
      if(operador === '-')valor1 -= inicial;
      if(operador === '*')valor1 *= inicial;
      if(operador === '/')valor1 /= inicial;
   }
   console.log(valor1)
}
teste('-',90,10,10,10,70)


function criaConta(multiplicador)
{
   return function(n)
   {
      return n * multiplicador;
   }
}
const dois = criaConta(2)
const tres = criaConta(3)
const quatro = criaConta(4)

console.log(dois(2));
console.log(tres(2));
console.log(quatro(2));

const name = 'Marcus'
function FalaNome()
{
   console.log(name)
}
FalaNome()