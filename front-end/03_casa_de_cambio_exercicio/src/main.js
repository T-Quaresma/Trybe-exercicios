const cambInp = document.querySelector("input");
const inpButton = document.querySelector('button');
const infoBlock = document.querySelector('#campo-de-info');
const infoBlockCoin = document.querySelector('h2');

inpButton.addEventListener("click", () => {
  const inpVal = cambInp.value.toUpperCase();

  fetch("./src/cambio.json")
    .then(response => response.json())
    .then(data => {
      if (data[inpVal]) {
        // Atualiza título
        infoBlockCoin.innerText = `Valores referentes a 1 ${inpVal}`;

        // Remove grid anterior, se já tiver
        const oldGrid = infoBlock.querySelector(".grid-info");
        if (oldGrid) oldGrid.remove();

        // Cria o grid
        const grid = document.createElement("div");
        grid.classList.add("grid-info");

        // Cria cards dinamicamente
        const campos = ["compra", "venda", "referencia"];
        campos.forEach(campo => { 
          const card = document.createElement("div");
          card.classList.add("card");

          const label = document.createElement("span");
          label.classList.add("label");
          label.innerText = campo.charAt(0).toUpperCase() + campo.slice(1);

          const valor = document.createElement("span");
          valor.classList.add("valor");
          valor.innerText = data[inpVal][campo];

          card.appendChild(label);
          card.appendChild(valor);
          grid.appendChild(card);
        });

        // Insere no bloco
        infoBlock.appendChild(grid);
      } 
    })
        .catch((error) => {
            console.log(`Erro ao fazer requisição ${error.message}`);
            document.getElementById('custom-alert').style.display = 'flex';
            document.getElementById('alert-ok').onclick = function() {
                document.getElementById('custom-alert').style.display = 'none';
            };
        })
  
})