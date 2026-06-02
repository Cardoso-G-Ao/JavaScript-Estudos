const numeros  =[1,2,3,4,5,6,7,8,9,10]

for (let numero of numeros){

{
    if(numero === 2)// pulou o 2
    {
        continue;// ela volta pro começo do laço
    }
       if(numero === 5)// pulou o 5
    {
        continue;// ela volta pro começo do laço
    }
    if (numero === 7)
    {
        break;// para quando encontra
    }
}
console.log(numero)
}


