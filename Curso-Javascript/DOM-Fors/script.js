const frutas = ['Abacaxi','Banana','Melancia','Mamão','Morango','Uva','Maça'];

for(let i = 0 ; i< frutas.length ; i++ )
{
  //  console.log(frutas[i])
}
for(let i in frutas)// nao retona a fruta mas sim o indice
{
    console.log(i)// retorna o indice
    console.log(frutas[i])// retorna a frut                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                
}

const pessoa ={
    nome: 'Gabriel',
    sobrenome: "Cardoso",
    idade: 18
};
for(let chaves in pessoa)
{
  //  console.log( pessoa[chaves]) retorna so o valor
    console.log(chaves +':', pessoa[chaves])// retorna nome , sobrenome , idade mais valor
  //  console.log(pessoa.nome)  
}

// for of
const names = ['luiz' , 'Marcos','Thomaz']
for( i = 0 ; i < names.length ; i++)
{
    //console.log(names[i])
}

for(let i in names)
{
  //  console.log(i)
}
for(let valor of names)
{
    console.log(valor)
}
names.forEach(function(valor , indice){
     console.log(indice , valor)
});

