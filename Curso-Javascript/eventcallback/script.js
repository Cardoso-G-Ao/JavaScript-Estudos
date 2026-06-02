function Tempo(min = 1000 , max = 2400)
{
    const num = Math.random() * (max - min)+ min;
    return Math.floor(num)// arredondou o numero
}

function Funcao1(callback)
{
    setTimeout(function()  {
       console.log('a')  
       if(callback) callback()      
    }, Tempo());
}
function Funcao2(callback)
{
    setTimeout(function()  {
       console.log('a')       
       if(callback) callback() 
    }, Tempo());
}
function Funcao3(callback)
{
    setTimeout(function()  {
       console.log('a')       
       if(callback) callback() 
    }, Tempo());
}
Funcao1(f1Callback);

function f1Callback()
{
    Funcao2(f2Callback);
}
function f2Callback()
{
Funcao3(f3Callback)
}
function f3Callback()
{
    console.log('oi')
}

// Funcao1()
// Funcao2()
// Funcao3()
