function criaPessoa(nome , sobrenome , idade, altura , peso)
{
return {
     nome,
     sobrenome,
     fala: function(assunto)
     {
        return `${/*this.*/nome} , está falando sobre ${assunto} ele tem ${this.idade} anos .`
     },
   idade: idade,
   altura: altura,
   peso: peso,
   imc: function(indice)
   {
    indice =    this.peso / (this.altura ** 2 ) ;
    return indice.toFixed(2);
   }
  } 
} 
const resposta = criaPessoa('a','b', 18, 1.80 , 75)
console.log(resposta.imc())
console.log(resposta.fala('js'))

function Pessoa(nome , sobrenome )
{
return{
 nome,
 sobrenome,
 //getter
  get nomeCompleto(){
     return `${this.nome} ${this.sobrenome}`  
},
// setter
set nomeCompleto(valorNomeCompleto)
{
    valorNomeCompleto = valorNomeCompleto.split(' ')
  //  this.nome = valorNomeCompleto.shift(); //cortei o primeiro nome
  this.sobrenome = valorNomeCompleto.join(' '); 
      console.log(valorNomeCompleto)
}
}
  
} 
Pessoa();
const resposta2 = Pessoa()
resposta2.nomeCompleto = 'Marcelo da Silva' 
//console.log(resposta2.nome) cortei o primeiro nome
console.log(resposta2.sobrenome)
