var Nombre = Juan;
alert (Nombre);
 var saludo = "Hola, " + nombre + "!";
 alert(saludo);
var milista = [45, 20, 5, 44, 56];
//Calcular la suma de los elementos de la lista
var suma = 0;
for (var i = 0; i < milista.length; i++) {
    suma += milista[i];
}

alert("La suma de los elementos de la lista es: " + suma);

if (suma > 200) {
    alert("La suma es mayor que 200");
} else {
    alert("La suma es menor o igual que 200");
}