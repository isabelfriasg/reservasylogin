const availableTables = [
    {number: 1, reserved: false},
    {number: 2, reserved: false},
    {number: 3, reserved: false},
    {number: 4, reserved: false},
    {number: 5, reserved: false},
    {number: 6, reserved: false},
    {number: 7, reserved: false},
    {number: 8, reserved: false},
    {number: 9, reserved: false},
    {number: 10, reserved: false},
    {number: 11, reserved: false},
    {number: 12, reserved: false},
];

const occupiedTables = [];

document.addEventListener('DOMContentLoaded', () =>{
    renderTables();
    document.getElementById('reserveButton').addEventListener('click', reserveTable);
    document.getElementById('reportButton').addEventListener('click', generateReport);
});

function renderTables (){
    const availableTablesDiv = document.getElementById('availableTables');
    const occupiedTablesDiv = document.getElementById('occupiedTables');

    availableTablesDiv.innerHTML = '';
    occupiedTablesDiv.innerHTML = '';

    availableTables.forEach(table =>{
        const tableDiv = document.createElement('div');
        tableDiv.className = 'table';
        tableDiv.innerHTML = `<img src="mesa.jpg" alt="Mesa ${table.number}"><div class="table-name">Mesa ${table.number}</div>`;

        if(!table.reserved){
            const reserveButton = document.createElement('button');
            reserveButton.className = 'button';
            reserveButton.textContent = 'Reservar';
            reserveButton.onclick = () => reserveTableByNumber(table.number);
            tableDiv.appendChild(reserveButton);
        }
        availableTablesDiv.appendChild(tableDiv);
    });

    occupiedTables.forEach(table => {
        const tableDiv = document.createElement('div');
        tableDiv.className = 'table';
        tableDiv.innerHTML = `<img src="mesa.jpg" alt="Mesa ${table.number}"><div class="table-name">Mesa ${table.number}</div>`;
        const releaseButton = document.createElement('button');
        releaseButton.className = 'button';
        releaseButton.textContent= 'Liberar';
        releaseButton.onclick = () => releaseTable(table.number);
        tableDiv.appendChild(releaseButton);
        occupiedTablesDiv.appendChild(tableDiv);
    });
}

function reserveTable(){
    const customerName = document.getElementById('customerName').value.trim();
    const customerLast = document.getElementById('customerLast').value.trim();
    const reservationDate = document.getElementById('reservationDate').value;
    const reservationTime = document.getElementById('reservationTime').value;
    const tableNumber = parseInt(document.getElementById('tableNumber').value);

    if(!customerName || !customerLast || !reservationDate || !reservationTime || isNaN(tableNumber) || tableNumber < 1 || tableNumber > availableTables.length){
        alert('Por favor ingresa todos los datos correctamente.');
        return
    }
    const table = availableTables.find(t => t.number === tableNumber);
    if(table && !table.reserved){
        table.reserved = true;
        occupiedTables.push({ number: table.number, customer: `${customerName} ${customerLast}`, date: reservationDate, time: reservationTime, timestamp: new Date()});

        renderTables();
        document.getElementById('customerName').value = '';
        document.getElementById('customerLast').value = '';
        document.getElementById('reservationDate').value = '';
        document.getElementById('reservationTime').value = '';
        document.getElementById('tableNumber').value = '';
    }else{
        alert('La mesa ya esta reservada o no existe.');

    }
}


function reserveTableByNumber(tableNumber){
    const customerName = document.getElementById('customerName').value.trim();
    const customerLast = document.getElementById('customerLast').value.trim();
    const reservationDate = document.getElementById('reservationDate').value;
    const reservationTime = document.getElementById('reservationTime').value;

    if(!customerName || !customerLast || !reservationDate || !reservationTime){
        alert('Por favor, ingresa todos los datos correctamente.');
        return;
    }

    const table = availableTables.find(t => t.number === tableNumber);
    if(table && !table.reserved){
        table.reserved = true;
        occupiedTables.push({number: table.number, customer: `${customerName} ${customerLast}`, date: reservationDate, time: reservationTime });
        renderTables ();

        document.getElementById('customerName').value = '';
        document.getElementById('customerLast').value = '';
        document.getElementById('reservationDate').value = '';
        document.getElementById('reservationTime').value = '';

        }else{
        alert('La mesa ya esta reservada o no existe.');
    }
}

function releaseTable(tableNumber){
    const index = occupiedTables.findIndex(t => t.number === tableNumber);
    if(index !== -1){
        const table = occupiedTables[index];
        availableTables.find(t => t.number === table.number).reserved = false;
        occupiedTables.splice(index, 1);
        renderTables();
    }
}

function generateReport(){
    const reportOutput = document.getElementById('reportOutput'); 
    reportOutput.textContent = 'Reporte de Reservas Actuales: \n\n';
    occupiedTables.forEach (table => {
        reportOutput.textContent += `Mesa ${table.number} - Reservada por: ${table.customer} - Fecha: ${table.date} - Hora: ${table.time}\n`;
});

if (occupiedTables.length === 0){
    reportOutput.textContent += 'No hay reservas actuales.'
    }
}