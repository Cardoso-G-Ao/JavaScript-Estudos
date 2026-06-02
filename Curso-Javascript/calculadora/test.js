function criarCalculadora()
{
  return{
Display: document.querySelector('.display'),
// Limpar: document.querySelector('.limpar'),
// Apgar: document.querySelector('.apagar'),
// Igual: document.querySelector('.igual'),
inicia(){
this.cliqueBotao();
this.pressionaEnter();
this.Display.focus();
},
pressionaEnter(){
 this.Display.addEventListener('keydown', (ei) => {
   if(ei.key === 'Enter'){
     ei.preventDefault();
      this.Calcular();
   }
 });
},
Calcular(){
  let conta = this.Display.value;
  try{
  const resultado = Function('"use strict";return (' + conta + ')')();
   if(resultado === undefined || Number.isNaN(resultado)){
   alert('conta invalida')
    this.limparBotao();
    return;
   }
  this.Display.value = String(conta)
  }catch(e){
   alert('conta invalida')
    this.limparBotao();
   return;
  }
},
limparBotao(){
 this.Display.value = ' ';
},
apagaUm(){
 this.Display.value = this.Display.value.slice(0, -1);
},
cliqueBotao(){
  document.addEventListener('click', ep => {
  const el = ep.target;
if(el.classList.contains('num')){
        this.btnParaDisplay(el.innerText);
       }
       if(el.classList.contains('limpar')){
        this.limparBotao()
       }
       if(el.classList.contains('apagar')){
        this.apagaUm();
       }
       if(el.classList.contains('igual')){
         this.Calcular(); 
       }
    });
   },
   btnParaDisplay(valor){
    this.Display.value +=valor ; 
   }
  }; 
};
const calculadora = criarCalculadora();
calculadora.inicia();
























































