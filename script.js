document.querySelectorAll(".inventario").forEach(inv => {
  const personagem = inv.dataset.personagem;
  const max = Number(inv.dataset.max);

  let inventario = JSON.parse(localStorage.getItem("inv_" + personagem)) || [];

  const lista = inv.querySelector(".lista-itens");
  const pesoSpan = inv.querySelector(".peso-atual");
  const nomeInput = inv.querySelector(".item-nome");
  const pesoInput = inv.querySelector(".item-peso");
  const btnAdd = inv.querySelector(".add-item");
  const barraFill = inv.querySelector(".status-fill");

  function parsePeso(valor) {
    return Number(valor.replace(",", "."));
  }

  function atualizar() {
    lista.innerHTML = "";

    const pesoTotal = inventario.reduce((t, i) => t + i.peso, 0);

    inventario.forEach((item, i) => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${item.nome} (${item.peso.toFixed(1).replace(".", ",")} kg)
        <button>x</button>
      `;

      li.querySelector("button").onclick = () => {
        inventario.splice(i, 1);
        salvar();
      };

      lista.appendChild(li);
    });

    pesoSpan.textContent = pesoTotal.toFixed(1).replace(".", ",");

    const porcentagem = Math.min(100, (pesoTotal / max) * 100);
    barraFill.style.width = porcentagem + "%";
  }

  function salvar() {
    localStorage.setItem("inv_" + personagem, JSON.stringify(inventario));
    atualizar();
  }

  btnAdd.onclick = () => {
    const nome = nomeInput.value.trim();
    const peso = parsePeso(pesoInput.value);

    if (!nome || isNaN(peso) || peso <= 0) return;

    const totalAtual = inventario.reduce((t, i) => t + i.peso, 0);
    if (totalAtual + peso > max) {
      alert("Carga máxima excedida!");
      return;
    }

    inventario.push({ nome, peso });

    nomeInput.value = "";
    pesoInput.value = "";

    salvar();
  };

  atualizar();
});
