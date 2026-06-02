num1 = document.getElementById("num1");
num2 =  document.getElementById("num2");


function maior() 
{
num1 = document.getElementById("num1");
num2 =  document.getElementById("num2");

if (num1.value > num2.value)
{
    console.log("num1 é maior   " + num1.value)
}
else
{
    console.log("num2 é maior   " + num2.value)
}

}
maior()

function MAIOR(x , y)
{
    if(x > y)
    {
         return x
    }
    else if (y> x)
    {
        return y
    }
    else
    {
     return "São iguais"
    }

// if(x > y) return x ; return y;
//return x > y ? x : y ;
}
console.log(MAIOR(10,10))

const MAIOR2 = (x, y) =>
{
    return x > y ? x : y;
}
console.log(MAIOR2(20,30))

// function Epaisagem(largura , Altura)
//{
//
//if(Largura > Altura) return  true ; return  false ;
//return largura >= Altura ? true : false;
// return largura > Altura ; 
//}
const Epaisagem = (Largura , Altura ) =>  Largura > Altura;
console.log(Epaisagem(2000,1400))

function Numero(number1)
{
if (typeof number1 !== 'number' )return number1;
if(number1 % 3 === 0 && number1 % 5 == 0 ) return "FizzBuzz";
if (number1 % 3 === 0)  return "Fizz";
if (number1 % 5 === 0)  return "Buzz";
return number1;

   
}
for(let i = 0 ; i < 100 ; i++)
{
    console.log(i, Numero(i))
}

try{
console.log(NaoExisto);// nada 
}
catch(err)
{
    console.log("NaoExisto , não existe")// não exibir o erro completo
    
}
/*function Soma( A , B)
{
   if(typeof A !== 'number' || typeof B !== 'number')
   {
    throw new Error('um dos dois não é um inteiro')
   }
  return A + B 
}
 try
 {
    console.log(Soma(1 , 2))
    console.log(Soma('1',2))
 }
 catch(err)
 {
 console.log(err)
 }
console.log(Soma("1",10))
*/

try
{
    // quando der certo
    console.log('Abri um arquivo')
    console.log('Manipulei o arquivo e gerou um erro')
    console.log('Fechei o arquivo')

    try{

    }catch(e)
    {
        console.log("Deu erro")
    }
    finally
    {
        console.log("Executando....")
    }
}
catch (e)
{
// quando der errado
console.log('Tratando o erro') 
}
finally
{
// sempre
console.log("Executando...")
}

function RetornaHora(data)
{
    if(data && !(data instanceof Date))
    {
        throw new TypeError("Esperando instancia de data.");
    }
    if(!data)
    {
        data = new Date();
    }
    return data.toLocaleString('pt-BR',
    {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }); 
}
try{
//const dateTest = new Date('01-01-2001 11:57:26')
const hora = RetornaHora();
console.log(hora)
}catch(e)
{
// 
}
finally
{
console.log("OK!")
}

//RetornaHora(new Date(11))


function MostrarHora()
{
    let DataHora= new Date();
    return DataHora.toLocaleTimeString('pt-BR',
    {
      hour12: false
    });
}
function Intervalo()
{
   console.log(MostrarHora())
}

//setInterval(Intervalo , 1000)
//setInterval(function (){ console.log(MostrarHora(), 1000)} )
//console.log(MostrarHora())

function SegundosHora(segundos)
{
    const DataCerta = new Date(segundos * 1000);
    return  DataCerta.toLocaleTimeString('pt-BR',{
   hour12: false,
   timeZone: 'GMT'

    });
}

const Timer = document.querySelector('#mostrar');
const inicio = document.querySelector('.Inicio');
const pausar = document.querySelector('.Pausar');
const zerar = document.querySelector('.Zerar'); 
let segundos = 0;
let Time ;

function IniciarRelogio()
{
    Time = setInterval(function()  {
        segundos = segundos + 1 ;
Timer.innerHTML = SegundosHora(segundos)
    }, 1000);
}
function PararRelogio()
{
clearInterval(Time);
}
function ZerarRelogio()
{
   Timer.innerHTML = '00:00:00'
   segundos = 0
}

document.addEventListener('click', function(a){
 const ef = a.target;
if(ef.classList.contains('Zerar')){
    console.log('clicou')
    ZerarRelogio();
   }
if(ef.classList.contains('Inicio')){
    console.log('clicou')
     Timer.classList.remove('cor');
    clearInterval(Time);
    IniciarRelogio();
   }
if(ef.classList.contains('Pausar')){
    console.log('clicou')
    Timer.classList.add('cor')
    PararRelogio();
   }
//console.log(e.target)    
});


/*
inicio.addEventListener('click' , function(event){
    Timer.classList.remove('cor');
   clearInterval(Time);
    IniciarRelogio();
   
})
pausar.addEventListener('click' , function(event){
    Timer.classList.add('cor')
    PararRelogio();
})

zerar.addEventListener('click' , function(event){
  ZerarRelogio();  
})
*/



