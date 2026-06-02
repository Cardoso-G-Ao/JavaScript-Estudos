const Adicionar = document.querySelector('.adicionar');//button
const Tarefa = document.querySelector('.tarefa');// input
const Resposta = document.querySelector('.respostaLista'); // ul

function CriaLista()
{
const li = document.createElement('li');
return li;
}

function CriarBotao(li)
{
    li.innerText += ' ';
    const button = document.createElement('button');
    button.innerText = 'Apagar';
    button.setAttribute('class' , 'apagar')
    li.appendChild(button)
    
}
function Salvar()
{
    const liTArefa = Resposta.querySelectorAll('li')
    const listaTarefa = [];

    for (let tarefas of liTArefa)
    {
        let TarefaTexto =tarefas.innerText;
         TarefaTexto = TarefaTexto.replace('Apagar', ' ').trim()
         listaTarefa.push(TarefaTexto)
    }
    const TarefasJson =JSON.stringify(listaTarefa);
    localStorage.setItem('Resposta', TarefasJson);
}



Tarefa.addEventListener('keypress', function(k){

   if(k.keyCode === 13)
   {
    if(!Tarefa.value) return;
    CriaTarefa(Tarefa.value) 
//console.log('Enter foi clicado')
   }
});

function CriaTarefa(textoInput)
{
    const li = CriaLista();
    li.innerText = textoInput;
    Resposta.appendChild(li);
     CriarBotao(li);
   Limpar();
   Salvar();
//Resposta.innerHTML = textoInput
}

function Limpar(){
    Tarefa.value = '';
    Tarefa.focus();
}


Adicionar.addEventListener('click', function(){
if(!Tarefa.value) return;
CriaTarefa(Tarefa.value)

})

document.addEventListener('click', function(ck){

    const test = ck.target
    if(test.classList.contains('apagar'))
      test.parentElement.remove();
     Salvar();
});

function SalvarTela()
{
    const tarefas = localStorage.getItem('Resposta')
    const TarefasLista =JSON.parse(tarefas)
    for(let tarefa of TarefasLista)
    {
        CriaTarefa(tarefa)
    }
}
SalvarTela();