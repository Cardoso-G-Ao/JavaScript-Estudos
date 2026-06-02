/*
operadores logicos 
&& -> e
|| -> ou 
! -> não
*/
const horas = 22;
if(horas < 12)
{
    console.log("Bom dia;");

}
else if(horas >= 12  && horas < 18)
{
console.log("Boa tarde;");
}
else if(horas >= 18 && horas <= 23)
{
console.log("Boa noite;");
}
else
{
 console.log("Já e outro dia");
}

