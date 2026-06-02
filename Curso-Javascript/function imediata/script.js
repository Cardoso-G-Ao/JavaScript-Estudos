(function()
{
const name = 'Luiz'
console.log(name)
})();

const name = 'Qualquer coisa'
console.log(name)


(function(cidade,bairro,rua)
{
const  sobrenome = 'Cardoso'

function criaNome(name)
{
return name + '  ' + sobrenome
}
function falaNome()
{
    console.log(criaNome('Gabriel'))
}
falaNome();
console.log(cidade,bairro,rua)
})('Bh','Savassi','Alvaro da Silva');