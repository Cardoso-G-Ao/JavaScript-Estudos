const abrirmodal = document.querySelector("#open-modal");

const fecharmodal = document.querySelector("#fechar");

const modal = document.querySelector("#modal");

const fade = document.querySelector("#modal-fade");




function abrirFechar(){

 

    modal.showModal()

  

}
function Fecharabrir(){
  alert("Cadastro concluido!");
  
}

  function mascara_telefone() {
    //limitador
    var tel = document.getElementById("InpTelefone").value
    tel = tel.slice(0, 14) //(pode limitar a quantidade de char na entrada pelo java script)
    document.getElementById("InpTelefone").value = tel
    tel = document.getElementById("InpTelefone").value.slice(0, 10)

    //máscara
    var tel_formatado = document.getElementById("InpTelefone").value
    if (tel_formatado[0] != "(") {
        if (tel_formatado[0] != undefined) {
            document.getElementById("InpTelefone").value = "(" + tel_formatado[0];
        }
    }

    if (tel_formatado[3] != ")") {
        if (tel_formatado[3] != undefined) {
            document.getElementById("InpTelefone").value = tel_formatado.slice(0, 3) + ")" + tel_formatado[3]
        }
    }

    if (tel_formatado[9] != "-") {
        if (tel_formatado[9] != undefined) {
            document.getElementById("InpTelefone").value = tel_formatado.slice(0, 9) + "-" + tel_formatado[9]
        }
    }
}
function mascara_cpf() {
    var cpf_formatado = document.getElementById("InpCpf").value


    if (cpf_formatado[3]) {
        if (cpf_formatado[3] != ".") {
            document.getElementById("InpCpf").value = cpf_formatado.slice(0, 3) + "." + cpf_formatado[3]
        }
    }

    if (cpf_formatado[7] != ".") {
        if (cpf_formatado[7]) {
            document.getElementById("InpCpf").value = cpf_formatado.slice(0, 7) + "." + cpf_formatado[7]
        }
    }

    if (cpf_formatado[11] != "-") {
        if (cpf_formatado[11]) {
            document.getElementById("InpCpf").value = cpf_formatado.slice(0, 11) + "-" + cpf_formatado[2]
        }
    }
}
function salvarnome() {
 localStorage.setItem("txtNome",  document.getElementById("InpNome").value)
   
}
function salvaremail() {
    localStorage.setItem("txtemail", document.getElementById("InpEmail").value);
}
function salvartele() {
    localStorage.setItem("txttelefone", document.getElementById("InpTelefone").value);
}
function salvarcpf() {
    localStorage.setItem("txtcpf", document.getElementById("InpCpf").value);
}

function salvarcodigo() {
    localStorage.setItem("txtsenha", document.getElementById("InpSenha").value);
}


var btn = document.querySelector("#btn");

function confirmar() {
    salvarcpf()
    salvarcodigo()
    salvartele()
    salvaremail()
    salvarnome()
}   
