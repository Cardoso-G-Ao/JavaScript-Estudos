//function max(x, y)
//{
    //if(x > y) return x;  return y;
//    return x > y ? x : y;
//}
const max2 = (x , y) =>  x > y ? x : y;
console.log(max2(10,2))


function paisagem(largura , altura)
{
// return largura > altura ? true : false;
 return largura >= altura;   
}

console.log(paisagem(1920,1920))

const epaisagem = (largura , altura) =>
  largura > altura;

console.log(epaisagem(1920 , 1920))

 function test()
 {
for(let num1 = 1; num1 <= 100;num1++)
{
if(num1 % 3 === 0 && num1 % 5 === 0)
{
    console.log("FizzBuzz"+" "+ typeof num1);
}
else if(num1 % 5 === 0)
{
  console.log("Buzz"+" "+ typeof num1); 
}
else if(num1 % 3 === 0)
{
  console.log("Fizz"+" "+ typeof num1); 
}
else 
{
  console.log( num1+" ", typeof num1  ) 
}
}
}
test();
  
function fizzbuzz(numero)
{
if(typeof numero !=='number')return numero;
if(numero % 3 === 0 &&numero % 5 === 0) return 'FizzBuzz-';
if(numero % 3 === 0)return 'Fizz-';
if(numero % 5 === 0)return 'Buzz-';

return numero

}
fizzbuzz();
console.log(fizzbuzz(15))



