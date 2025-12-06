<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="estilos.css">
      <link rel="stylesheet" href="css/styles.css" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <div class="container">
        <h1>Reserva de Mesas en el restaurante</h1>
        
        <h2>Mesas disponibles</h2>
        <a href="cerrar.php">Cerrar Sesión</a>
        <div id= "availableTables" class = "table-list"></div>

        <h2>Mesas Ocupadas</h2>
        <div id= "occupiedTables" class = "table-list"></div>

        <h2>Realizar Reserva</h2>
        <input type="text" id="customerName" placeholder="Nombre del cliente">
        <input type="text" id="customerLast" placeholder="Apellido del cliente">
        <input type="date" id="reservationDate" placeholder="Fecha">
        <input type="time" id="reservationTime" placeholder="Hora">
        <input type="number" id="tableNumber" placeholder="Numero de Mesas" min="1">

        <button id="reserveButton">Reservar Mesa</button>

        <h2>Emitir Reporte de Reservas</h2>
        <button id="reportButton"> Generar Reporte</button>
        <pre id="reportOutput"></pre>


    </div>

    <script src="script.js"></script>
</body>
<footer style="text-align:center; padding:20px; background:#f0f196; margin-top:20px;">
    <a href="manual.html" target="_blank">Manual de Usuario</a>
</footer>

</html>
