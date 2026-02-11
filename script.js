const products = {
    classic_brownie: {
        "1 Piece": 60,
        "250g": 250,
        "500g": 450,
        "1 Kg": 850,
        "Slab": 1200
    },
    choco_truffle: {
        "1 Piece": 70,
        "250g": 280,
        "500g": 520,
        "1 Kg": 950,
        "Slab": 1300
    },
    red_velvet: {
        "1 Piece": 80,
        "250g": 300,
        "500g": 550,
        "1 Kg": 1000,
        "Slab": 1400
    }
};

function updateRate(element) {
    const row = element.closest("tr");
    const product = row.cells[0].querySelector("select").value;
    const unit = row.cells[1].querySelector("select").value;
    const rateInput = row.cells[2].querySelector("input");

    if (product && unit && products[product][unit]) {
        rateInput.value = products[product][unit];
        calculateRow(rateInput);
    } else {
        rateInput.value = "";
        row.querySelector(".amount").innerText = "0";
    }
}

function calculateRow(element) {
    const row = element.closest("tr");
    const rate = parseFloat(row.cells[2].querySelector("input").value);
    const qty = parseFloat(row.cells[3].querySelector("input").value);
    const amountCell = row.querySelector(".amount");

    if (!isNaN(rate) && !isNaN(qty)) {
        amountCell.innerText = rate * qty;
    } else {
        amountCell.innerText = "0";
    }

    calculateGrandTotal();
}

function calculateGrandTotal() {
    let total = 0;
    document.querySelectorAll(".amount").forEach(cell => {
        total += parseFloat(cell.innerText) || 0;
    });

    document.getElementById("total").innerText = total;
}

function addRow(button) {
    const table = document.getElementById("productTable");
    const row = button.closest("tr");
    const newRow = row.cloneNode(true);

    newRow.querySelectorAll("select").forEach(select => select.value = "");
    newRow.querySelectorAll("input").forEach(input => {
        if (!input.readOnly) input.value = 1;
        else input.value = "";
    });

    newRow.querySelector(".amount").innerText = "0";
    table.appendChild(newRow);
}

function removeRow(button) {
    const table = document.getElementById("productTable");
    if (table.rows.length > 1) {
        button.closest("tr").remove();
        calculateGrandTotal();
    }
}
