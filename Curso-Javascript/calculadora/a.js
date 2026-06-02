function criarCalculadora() {
  return {
    Display: document.querySelector('.display'),

    inicia() {
      this.cliqueBotao();
      this.pressionaEnter();
      this.Display.focus();
    },

    pressionaEnter() {
      // Ouça no documento para funcionar mesmo se o foco estiver num botão
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault(); // evita "clicar" o botão focado
          this.Calcular();
        }
      });
    },

    Calcular() {
      const expr = this.Display.value;
      try {
        // mais seguro que eval para essa finalidade simples
        const resultado = Function('"use strict";return (' + expr + ')')();
        if (resultado === undefined || Number.isNaN(resultado)) {
          alert('conta inválida');
          this.limparBotao();
          return;
        }
        this.Display.value = String(resultado);
      } catch (e) {
        alert('conta inválida');
        this.limparBotao();
      }
    },

    limparBotao() {
      this.Display.value = '';
    },

    apagaUm() {
      this.Display.value = this.Display.value.slice(0, -1);
    },

    cliqueBotao() {
      document.addEventListener('click', (e) => {
        const el = e.target;

        if (el.classList.contains('num')) {
          this.btnParaDisplay(el.innerText);
        }
        if (el.classList.contains('limpar')) {
          this.limparBotao();
        }
        if (el.classList.contains('apagar')) {
          this.apagaUm();
        }
        if (el.classList.contains('igual')) {
          this.Calcular();
        }

        // *** O pulo do gato: volta o foco pro input ***
        this.Display.focus();
      });
    },

    btnParaDisplay(valor) {
      this.Display.value += valor;
    }
  };
}

const calculadora = criarCalculadora();
calculadora.inicia();
