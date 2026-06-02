try { //try = tentar
    console.log(a) // verifico se ouve um erro
}
catch(err){
    console.log('a não existe') // cai no bloco catch
    console.log(err)
}
function soma(x,y)
{
    if (typeof x !== 'number' || typeof y !== 'number')
    {
        throw new ReferenceError('x e y precisam ser numeros')
    }
    return x + y
}
try{
console.log(soma(10,2));
console.log(soma('10',2));
}
catch(erro)
{
console.log('Alguma coisa deu errado');
}

try
{
// exxecuta quando não a erro
}
catch 
{
// executada quanda há um erro
}
finally
{
// ele e sem executo tendo erro ou não
}
function retornaHora(data)
{
if(data && !(data instanceof Date))
{
    throw new TypeError('Esperando instância de date.')
}
if(!data)
{
    data = new Date();
}

return data.toLocaleTimeString('pt-BR', {
hour: '2-digit',
minute: '2-digit',
second: '2-digit',
hour12: false
} );
}
try{
const hora = retornaHora();
console.log(hora)
}
catch(e)
{

}
finally
{
    console.log('Tenha um  bom dia')
}
// 
//

function monstrarHora()
{
    let datinha = new Date

    return datinha.toLocaleTimeString('pt-BR',
        {
           horinha : false 
        }
    )
}
//console.log(monstrarHora())

//function intervalo()
//{
 //   console.log(monstrarHora())
//}
//setInterval(intervalo , 1000)

const time = setInterval(function ()
{
    console.log(monstrarHora());
},1000);

setTimeout(function()
{
 clearInterval(time);
},4000);

setTimeout( function()
{
    console.log('Olá mundo!')
}, 5000);