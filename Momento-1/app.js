alert("HEFESTO HERRAMIENTAS");

const NOMBREUSUARIO_HEFESTO = "nel_herramientas";
const CONTRASENA = "hefesto";

const INVENTARIO = {
  martillo: { precio: 25000, stock: 5 },
  destornillador: { precio: 17000, stock: 9 },
  serrucho: { precio: 45000, stock: 3 },
  llave: { precio: 20000, stock: 6 },
};

const calculoPrestarHerramienta = (precioDia, cantidad, dias) => {
  return precioDia * cantidad * dias;
};

const actualizarStockInventario = (stockActual, cantidadNueva) => {
  return stockActual + cantidadNueva;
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
    opcionMenu = Number(
      prompt(
        "MENU HEFESTO HERRAMIENTAS:\n" +
          "1. Ver inventario de herramientas disponibles\n" +
          "2. Prestar herramienta\n" +
          "3. Devolver herramienta\n" +
          "4. Salir\n" +
          "ELIGE UNA OPCION DEL MENU (1-4): ",
      ),
    );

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
        let herramientaPrestar = prompt(
          "ESCRIBA LA HERRAMIENTA QUE DESEA PRESTAR: ",
        ).toLowerCase();

        if (INVENTARIO[herramientaPrestar]) {
          let cantidadPrestar = Number(
            prompt("¿CUANTAS UNIDADES QUIERE PRESTAR?: "),
          );
          
          let diasPrestar = Number(
            prompt("¿POR CUANTOS DIAS LA VA A PEDIR PRESTADA?: "),
          );

          if (
            cantidadPrestar > 0 &&
            diasPrestar > 0 &&
            INVENTARIO[herramientaPrestar].stock >= cantidadPrestar
          ) {
            let totalPagar = calculoPrestarHerramienta(
              INVENTARIO[herramientaPrestar].precio,
              cantidadPrestar,
              diasPrestar,
            );

            INVENTARIO[herramientaPrestar].stock = actualizarStockInventario(
              INVENTARIO[herramientaPrestar].stock,
              -cantidadPrestar,
            );
            console.log(
              `PRESTAMO REGISTRADO > Herramienta: ${herramientaPrestar} | Cantidad: ${cantidadPrestar} | Dias: ${diasPrestar}\n` +
                `Total a pagar: $${totalPagar} | Nuevo stock disponible: ${INVENTARIO[herramientaPrestar].stock}`,
            );
          } else {
            alert(
              "ERROR >> POSIBLEMENTE FUERA DE STOCK, REVISE CON LA OPCION 1 DEL MENU.",
            );
          }
        } else {
          alert("ERROR >> LA HERRAMIENTA NO EXISTE EN EL STOCK");
        }
        break;

      case 3:
        let herramientaDevolver = prompt(
          "ESCRIBA LA HERRAMIENTA QUE DESEA DEVOLVER AL STOCK",
        ).toLowerCase();

        if (INVENTARIO[herramientaDevolver]) {
          let cantidadNueva = Number(
            prompt("¿CUANTAS UNIDADES DESEA DEVOLVER?: "),
          );

          if (cantidadNueva > 0) {
            INVENTARIO[herramientaDevolver].stock = actualizarStockInventario(
              INVENTARIO[herramientaDevolver].stock,
              cantidadNueva,
            );

            console.log(
              `DEVOLUCION REGISTRADA > Herramienta: ${herramientaDevolver} | Devueltas: ${cantidadNueva} | Stock actualizado: ${INVENTARIO[herramientaDevolver].stock}`,
            );
          } else {
            alert("ERROR >> CANTIDAD INVALIDA.");
          }
        } else {
          alert(
            "ERROR >> LA HERRAMIENTA NO EXISTE EN EL STOCK, REVISE CON LA OPCION 1 DEL MENU.",
          );
        }
        break;

      case 4:
        alert("SALIENDO DEL SISTEMA HEFESTO . . . . ");
        break;
      default:
        alert("ERROR <404> ; OPCION INVALIDA, INTENTELO DE NUEVO.");
    }
  } while (opcionMenu !== 4);
};

if (inicioSesionHefesto) {
  menuHerramientasHefesto();
} else {
  console.log("ACCESO BLOQUEADO: SE AGOTARON LOS 3 INTENTOS PERMITIDOS.");
}
