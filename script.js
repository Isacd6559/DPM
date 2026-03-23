        function mostrarAjuda() {
      alert("Se houver risco imediato, procure ajuda urgente. Ligue 190 ou 180.");
    }
    
    document.getElementById("formDenuncia").addEventListener("submit", function(event) {
      event.preventDefault();

      const nome = document.getElementById("nome").value;
      const tipo = document.getElementById("tipo").value;
      const descricao = document.getElementById("descricao").value;

      if (tipo === "" || descricao === "") {
        alert("Preencha pelo menos o tipo de violência e a descrição do caso.");
        return;
      }

      const protocolo = "SH" + Math.floor(Math.random() * 1000000);

      const mensagem = document.getElementById("mensagem");
      mensagem.style.display = "block";
      mensagem.innerHTML = "Denúncia registrada com sucesso. Protocolo gerado: <strong>" + protocolo + "</strong>";

      this.reset();
    });