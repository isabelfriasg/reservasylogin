<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.5.0/css/font-awesome.min.css">
    <link rel="stylesheet" href="css/estilos.css">
    <title>Document</title>
</head>
<body>
    <div class="contenedor">
        <h1 class="titulo"> Registrate</h1>
        <hr class="border">
        <form action="<?php echo htmlspecialchars($_SERVER['PHP_SELF']); ?>" method="POST" class="formulario" name="login">
             <div class="form-group">
                <i class="fa fa-user icono izquierda"></i> <input type="text" name="usuario" class="usuario" placeholder="Usuario">
            </div>
                <div class="form-group">
                <i class="fa fa-lock icono izquierda"></i> <input type="password" name="password" class="password" placeholder="Contraseña">
</div>
                <div class="form-group">
                <i class="fa fa-lock icono izquierda"></i> <input type="password" name="password2" class="password_btn" placeholder="Repetir Contraseña">
                <i class="submit-btn fa fa-arrow-right icono izquierda" onclick="login.submit()" ></i>
</div>
                <?php if (!empty($errores)) : ?>
                    <div class="error">
                        <ul>
                            <?php echo $errores; ?>
                        </ul>
                    </div> 
                <?php endif; ?>
        </form>
        <p class="texto-registrate">
            ¿Ya tienes cuenta?
            <a href="login.php">Iniciar Sesión</a>



        </p>
    </div>
</body>
</html>