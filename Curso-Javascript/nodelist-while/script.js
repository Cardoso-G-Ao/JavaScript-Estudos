const parafrafo = document.querySelector('.paragrafos');
const ps = parafrafo.querySelectorAll('p');
const titulo = document.querySelector('h1');
titulo.style.color = 'white';
const EstilosBody = getComputedStyle(document.body);
const backgroundcolorA = EstilosBody.backgroundColor ;
document.body.style.backgroundColor = 'black';

console.log(backgroundcolorA)


for(let p of ps)
{
    console.log(p)
    p.style.backgroundColor ='white'
    p.style.color= 'purple'
}
// while e do while
const nome = 'Gabriel';
 let  controle = 0 ;

 while(controle <= nome.length)
 {
  console.log(controle)
  controle++;// faça isso se não vira um laço infinito
 }
function random(min ,max)
{
    const t = Math.random() * (max - min ) + min ;
    return Math.floor(t);
}
const min = 1;
const max = 50;

let rand  = random(min , max);
console.log(rand)

while(rand !== 10)
{
    rand = random(min , max);
    console.log(rand)
}
// diferença entre while e for (Quando eu sei , que horas acaba o ciclo) , (while > não sei quando acaba o ciclo)
do 
{
    rand = random(min , max);
    console.log(rand)
} while (rand !== 10);