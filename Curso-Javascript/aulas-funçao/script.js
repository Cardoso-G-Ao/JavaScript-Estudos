function formulario(){
    const form = document.querySelector('.form');
    const Resposta = document.querySelector('.resultado');  
    let pessoas = [];
    function RecebeEvento (evento)
    {
      evento.preventDefault();

        const name = form.querySelector('.nome')
         const sobrenome = form.querySelector('.sobrenome')
          const peso = form.querySelector('.peso')
           const altura = form.querySelector('.altura')

pessoas.push(
     {
        name: name.value,
         sobrenome: sobrenome.value,
         peso: peso.value,
         altura : altura.value

     });
     console.log(pessoas);

        Resposta.innerHTML =`Seu formulário e:  </br>
         nome:${name.value}, </br>
         sobrenome: ${sobrenome.value}, </br>
         peso: ${peso.value}, </br>
         altura: ${altura.value} </br>`;
           
        
     //    Resposta.innerHTML +=`Seu formulário e:  </br>
      //   nome:${pessoas[0]}, </br>
      //   sobrenome: ${pessoas[1]}, </br>
      //  peso: ${pessoas[2]}, </br>
      //  altura: ${pessoas[3]} </br>`;

    }
    
    
  


    form.addEventListener('submit' , RecebeEvento);
}
formulario();