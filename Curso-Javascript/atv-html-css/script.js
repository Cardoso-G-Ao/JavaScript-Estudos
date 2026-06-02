function verificação()
{
     const form = document.querySelector('.form');
   const Resposta = document.querySelector('.resultado'); ;
        function resposta(evento)
        {

         evento.preventDefault();

          const  InputPeso = document.querySelector(".peso");
          const InputAltura = document.querySelector(".altura");

          const Peso = Number(InputPeso.value)
          const Altura = Number(InputAltura.value)  

       let IMC = Peso / Altura ** 2 ;
       
   if(!Peso || !Altura)
   {
    Resposta.innerHTML =`Algum Campo não está preenchido</br>
    de forma correta`;
    console.log("foi nada")
   }
   else
   {
 if(IMC < 18.5)
    {
        Resposta.innerHTML =`Seu IMC e:  </br> 
        abaixo do peso  </br>
         ${IMC} `;
          console.log("foi")
    }
    else if(IMC >= 18.5 && IMC < 24.9)
    {
          Resposta.innerHTML =`Seu IMC e:  </br> 
       peso normal </br>
         ${IMC} `;
          console.log("foi")
    }
    else if(IMC >= 24.9 && IMC < 29.9 )
    {
          Resposta.innerHTML =`Seu IMC e:  </br> 
     sobrepeso </br>
         ${IMC} `;
          console.log("foi")
    }
    else if(IMC >= 29.9 && IMC < 34.9)
    {
         Resposta.innerHTML =`Seu IMC e:  </br> 
       obesidade 1 </br>
         ${IMC} `;
          console.log("foi")
    }
    else if(IMC >= 34.9 && IMC < 39.9)
    {
         Resposta.innerHTML =`Seu IMC e:  </br> 
        obesidade 2  </br>
         ${IMC} `;
          console.log("foi")
    }
    else 
    {
         Resposta.innerHTML =`Seu IMC e:  </br> 
       obesidade 3 </br>
         ${IMC} `;
          console.log("foi")
    }
    
   }
    }

    form.addEventListener('submit' ,resposta);
   
}
verificação();