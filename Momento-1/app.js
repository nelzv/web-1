const NOMBREUSUARIO = "nel_herramientas";
const CONTRASENA = "hefesto";
/* 
const precio = {
    martillo: 25000,
    destornillador: 17000,
    serrucho: 45000,
    llave: 20000
}; */

const INVENTARIO = {
  martillo: { precio: 25000, stock: 5 },
  destornillador: { precio: 17000, stock: 9 },
  serrucho: { precio: 45000, stock: 3 },
  llave: { precio: 20000, stock: 6 },
};

alert("HEFESTO HERRAMIENTAS");

const inicioSesionHefesto = () => {
  for (let intentos = 0; intentos < 3; intentos++) {
    let nombre = prompt(
      "POR FAVOR ESCRIBE TU NOMBRE DE USUARIO EN EL SISTEMA VV",
    );
    let contrasena = prompt(
      "POR FAVOR, ESCRIBE TU CONTRASEÑA DE ADMINISTRADOR VV",
    );

    if (nombre === NOMBREUSUARIO && contrasena === CONTRASENA) {
      console.log(
        "Bienvenido al sistema de prestamo de harramientas de HEFESTO.",
      );
      return true;
    } else {
      alert(
        "INCORRECTO, LE QUEDAN " + (3 - (intentos + 1)) + " INTENTOS RESTANTES.",
      );
    }
  }
  return false;
};
