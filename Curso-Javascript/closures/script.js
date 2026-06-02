function FalarNome(nome){
    return function() {
        return nome;
    };
};
const retornoUm = FalarNome('Tadeu');
const retornoDois = FalarNome('Joana');
console.log(retornoUm);
console.log(retornoDois);
console.log(retornoUm(), retornoDois())

