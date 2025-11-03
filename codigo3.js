var milista = [50, 60, 40, 40, 40];
function mostrarLista() {
    //Calcular la suma de los elementos de la lista
    var suma = 0;
    for (var i = 0; i < milista.length; i++) {
        suma += milista[i];
    }
    alert("La suma de los elementos de la lista es: " + suma);
   
  }

function condicionales(suma) {
   if (suma > 200) {
    alert("La suma es mayor que 200");
  } else {
    alert("La suma es menor o igual que 200");
  }
}

function opciones() {
switch (suma) {
    case 200:
        alert("La suma es exactamente 200");
        break;
    case 250:
        alert("La suma es exactamente 250");
        break;
    default:
        alert("La suma no es ni 200 ni 250");
        break;
}       
}

function ciclos() {
 var contador = 0;
 while (contador < 300) {
    contador += 10;
 }
 alert("La suma final es: " + contador);
}

//mostrarLista();
condicionales(250);