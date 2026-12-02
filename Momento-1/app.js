alert("HEFESTO HERRAMIENTAS");

const NOMBREUSUARIO_HEFESTO = "nel_herramientas";
const CONTRASENA = "hefesto";

const INVENTARIO = {
  martillo: { precio: 25000, stock: 5 },
  destornillador: { precio: 17000, stock: 9 },
  serrucho: { precio: 45000, stock: 3 },
  llave: { precio: 20000, stock: 6 },
};

const inicioSesionHefesto = () => {
  for (let intentos = 0; intentos < 3; intentos++) {
    let nombre = prompt(
      "POR FAVOR ESCRIBE TU NOMBRE DE USUARIO EN EL SISTEMA VV",
    );
    let contrasena = prompt(
      "POR FAVOR, ESCRIBE TU CONTRASEÑA DE ADMINISTRADOR VV",
    );

    if (nombre === NOMBREUSUARIO_HEFESTO && contrasena === CONTRASENA) {
      console.log(
        "Bienvenido al sistema de prestamo de harramientas de HEFESTO.",
      );
      return true;
    } else {
      alert(
        "INCORRECTO, LE QUEDAN " +
          (3 - (intentos + 1)) +
          " INTENTOS RESTANTES.",
      );
    }
  }
  return false;
};

const menuHerramientasHefesto = () => {
  let opcionMenu;

  do {
    opcionMenu = Number(prompt(
      "MENU HEFESTO HERRAMIENTAS:\n" +
        "1. Ver inventario de herramientas disponibles\n" +
        "2. Prestar herramienta\n" +
        "3. Devolver herramienta\n" +
        "4. Salir\n" +
        "ELIGE UNA OPCION DEL MENU (1-4): ",
    ));

    switch (opcionMenu) {
      case 1:
        console.log(
          "INVENTARIO DE HERRAMIENTAS DISPONIBLES > \n" +
            `Martillo: $${INVENTARIO.martillo.precio} | Stock: ${INVENTARIO.martillo.stock}\n` +
            `Destornillador: $${INVENTARIO.destornillador.precio} | Stock: ${INVENTARIO.destornillador.stock}\n` +
            `Serrucho: $${INVENTARIO.serrucho.precio} | Stock: ${INVENTARIO.serrucho.stock}\n` +
            `Llave: $${INVENTARIO.llave.precio} | Stock: ${INVENTARIO.llave.stock}`,
        );
        break;

      case 2:
        console.log("Modulo de prestamo de herramientas seleccionado.");
        break;

      case 3:
        console.log("Modulo de devolucion de herramientas seleccionado.");
        break;

      case 4:
        alert("SALIENDO DEL SISTEMA HEFESTO . . . . ");
        break;
      default:
        alert("ERROR <404> ; OPCION INVALIDA, INTENTELO DE NUEVO.");
    }
  } while (opcionMenu !== 4);
};

menuHerramientasHefesto();