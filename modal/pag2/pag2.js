function recuperarItem() {
    var nome = document.querySelector("#valorNome");
    var cpf = document.querySelector("#valorCpf");
    var email = document.querySelector("#valoremail")
    var codigo = document.querySelector("#valorCodigo")
    var telefone = document.querySelector("#valorTelefone")

    nome.textContent =  localStorage.getItem('txtNome');
    cpf.textContent =  localStorage.getItem('txtcpf');
    email.textContent = localStorage.getItem('txtemail');
    telefone.textContent = localStorage.getItem('txttelefone')
    codigo.textContent = localStorage.getItem('txtsenha');
}
