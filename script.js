// --- INICIALIZAÇÃO DAS PARTÍCULAS ---
particlesJS("particles-js", {
  particles: {
    number: { value: 60, density: { enable: true, value_area: 800 } },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: { value: 0.3 },
    size: { value: 3, random: true },
    line_linked: { enable: true, distance: 150, color: "#f0dada", opacity: 0.2, width: 1 },
    move: { enable: true, speed: 2 }
  },
  interactivity: {
    events: { onhover: { enable: true, mode: "grab" }, onclick: { enable: true, mode: "push" } }
  }
});

// --- LÓGICA DO CRUD ---
let items = [];

function renderTable() {
    const body = document.getElementById('itemBody');
    body.innerHTML = '';
    
    items.forEach((item, index) => {
        body.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item}</td>
                <td>
                    <button class="btn-del" onclick="deleteItem(${index})">Excluir</button>
                </td>
            </tr>
        `;
    });
}

function addItem() {
    const input = document.getElementById('itemName');
    if (input.value !== "") {
        items.push(input.value);
        input.value = "";
        renderTable();
    }
}

function deleteItem(index) {
    items.splice(index, 1);
    renderTable();
}