// operação ternaria
// (condição) js ? Valor verdadeiro : valor falso;
const PontuacaoVip = 1000;
const VIP = PontuacaoVip >= 1000 ? 'UsuarioVip' : 'UsuarioNormal';
console.log(VIP);

// objeto date
const data = new Date();// 31/ 12 / 69  Timestamp unix ou epoca unix
console.log(data.toString());

const Data = new Date(2025 , 4 ,29 , 22, 0, 0 /*1000  milisegundos*/ );
console.log(Data)// mes começa em 0 : janeiro = 0 , fevereiro = 1 ...

let DataCompleta  ={
dia : data.getDate(),
mes  : data.getMonth(),
ano : data.getFullYear(),
hora : data.getHours(),
minuto :  data.getMinutes(),
segundos :  data.getSeconds(),
milisegundos : data.getMilliseconds()
}
let apresentar = console.log(`DATA COMPLETA: </br>
    dia:  ${DataCompleta.dia}          </br>
    mes:  ${DataCompleta.mes}          </br>
    ano:  ${DataCompleta.ano}          </br>
    hora: ${DataCompleta.hora}          </br>
    minuto:  ${DataCompleta.minuto}       </br>
    segundos :  ${DataCompleta.segundos}    </br>
    milisegundos: ${DataCompleta.milisegundos}`)

// swith case
/*
if(diasemana === 0 )
{
console.log(textodiasemana[0])
}
else if(diasemana === 1)
{
console.log(textodiasemana[1])
}
else if(diasemana === 2)
{
console.log(textodiasemana[2])
}
else if(diasemana === 3)
{
console.log(textodiasemana[3])
}
else if(diasemana === 4)
{
console.log(textodiasemana[4])
}
else if(diasemana === 5)
{
console.log(textodiasemana[5])
}
else
{
console.log(textodiasemana[6])
}*/ 
let exibir = document.querySelector(".datinha");
const dota = new Date();// ta funcionando
console.log(dota)   



function getdiadasemanatexto(diasemana){
let textodiasemana =["Domingo","segunda" ,"Terça" , "Quarta" , "Quinta", "Sexta", "Sábado"]
switch(diasemana)
{
    case 0:
        console.log(textodiasemana[0]);
         return textodiasemana[0];
         case 1:
        console.log(textodiasemana[1]);
         return textodiasemana[1];
         case 2:
        console.log(textodiasemana[2]);
           return textodiasemana[2];
         case 3:
        console.log(textodiasemana[3]);
         return textodiasemana[3];
         case 4:
        console.log(textodiasemana[4]);
         return textodiasemana[4]; 
         case 5:
        console.log(textodiasemana[5]);
        return textodiasemana[5];
       case 6:
        console.log(textodiasemana[6]);
         return textodiasemana[6];
         default:
            textodiasemana  = '';
        return textodiasemana;
}
}
function getdomes(mess){
let textomes = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
switch(mess)
{
    case 0:
        console.log(textomes[0]);
          return textomes[0];
         case 1:
        console.log(ttextomes[1]);
           return textomes[1];
         case 2:
        console.log(textomes[2]);
           return textomes[2];
         case 3:
        console.log(textomes[3]);
          return textomes[3];
         case 4:
        console.log(textomes[4]);
         return textomes[4];
         case 5:
        console.log(textomes[5]);
           return textomes[5];
        case 6:
        console.log(textomes[6]);
          return textomes[6];
        case 7:
        console.log(textomes[7]);
          return textomes[7];
        case 8:
        console.log(textomes[8]);
         return textomes[8];
        case 9:
        console.log(textomes[9]);
        return textomes[9];
        case 10:
        console.log(textomes[10]);
          return textomes[10];
        default:
        console.log(textomes[11]);
          return textomes[11]
}
}
exibir.innerHTML = `${getdiadasemanatexto(dota.getDay())} , do mês ${getdomes(dota.getMonth())} de ${dota.getFullYear()} </br> ${dota.toLocaleString()}`;



const brasilia = "Horário oficial de brasilia";



// horas = (horas)// tira o GMT-0300 
     


