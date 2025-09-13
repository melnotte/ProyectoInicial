let numeroSecreto = 0;
let numeroUsuario = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximoPosible = 10;
let maximosIntentos = 3;


condicionesIniciales();


//console.log(numeroScreto);

while(numeroUsuario != numeroScreto)
{
    numeroUsuario = parseInt(prompt(`Ingrese un número entre 1 y ${numeroMaximoPosible}, por favor: `));
    console.log(typeof(numeroUsuario));

    if (numeroUsuario == numeroScreto) {

        //Interpolación/Template strings + operador ternario ?(if) :(else)
        alert(`Acertaste, el número es ${numeroUsuario} lo hiciste en ${intentos} ${intentos == 1 ? 'vez' : 'veces'}`);
    } else{
        if (numeroUsuario > numeroScreto) {
            alert("El número es menor");
        } else {
            alert("El número es mayor");
        }
        intentos++;
        //palabraVeces = 'veces';
        console.log(intentos);

        if( intentos > maximosIntentos) {
            alert(`Alcanzaste el número máximo de ${maximosIntentos} intentos`);
            break;
        }
    }

}

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){    
    //let numeroDeUsuario = document.querySelector('input');
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `¡Felicidades, acertaste en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }   
    else{
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número es menor');
        } else {
            asignarTextoElemento('p', 'El número es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
}

function asignarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximoPosible)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    if (listaNumerosSorteados.length == numeroMaximoPosible) {
        asignarTextoElemento('p', 'Se han sorteado todos los números posibles');
    }
    else {
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return asignarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;  
        }
    }
}



function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Ingresa un número entre 1 y ${numeroMaximoPosible}`);
    //Asignar nuevo número secreto
    numeroSecreto = asignarNumeroSecreto();
    //Reiniciar intentos
    intentos = 1;
}

function reiniciarJuego(){
    //Limpiar caja
    limpiarCaja();
    //Condiciones
    condicionesIniciales();
    //Deshabilitar botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}




/*DESAFÍOS

//Pregunta al usuario qué día de la semana es. Si la respuesta es "Sábado" o "Domingo", muestra "¡Buen fin de semana!".
// De lo contrario, muestra "¡Buena semana!".

weekDay = prompt("¿Qué día de la semana es? ");
console.log(weekDay);

if (weekDay == "Sábado" || weekDay == "Domingo") {
    alert("¡Buen fin de semana!");
} else{
    alert("¡Buena semana!");
}

//Verifica si un número ingresado por el usuario es positivo o negativo. Muestra una alerta informativa.
numeroUsuario = prompt("Ingresa un número: ");
console.log(numeroUsuario);

if (numeroUsuario > 0) {
    alert("El número es positivo")
} else {
    alert("El número es negativo o cero")
}

//Crea un sistema de puntuación para un juego. Si la puntuación es mayor o igual a 100, muestra "¡Felicidades, has ganado!".
// En caso contrario, muestra "Intentalo nuevamente para ganar.".

let score = 20;

if (score >= 100) {
    alert("¡Felicidades, has ganado!");
} else {
    alert("Intentalo nuevamente para ganar.");
}

//Crea un mensaje que informe al usuario sobre el saldo de su cuenta, utilizando un template string para incluir el valor del saldo.
let saldoUsuario = 1;

alert(`El saldo de su cuenta es: ${saldoUsuario}`);

//Pide al usuario que ingrese su nombre mediante un prompt. Luego, muestra una alerta de bienvenida usando ese nombre.
nombreUsuario = prompt("Nombre de usuario: ");

alert(`Bienvenida ${nombreUsuario}`);*/

///* Desafíos:

//Crea un contador que comience en 1 y vaya hasta 10 usando un bucle 'while'. Muestra cada número.
/*let contador = 1;

while(contador <= 10) {
    alert(contador);
    contador++;
}*/

//Crea un contador que comience en 10 y vaya hasta 0 usando un bucle 'while'. Muestra cada número.
/*let contador = 10;

while(contador >= 0) {
    alert(contador);
    contador--;
}*/

/*Crea un programa de cuenta regresiva. Pide un número y cuenta desde 0 hasta ese número utilizando un bucle 'while' en la consola del navegador.
let numero = prompt('Ingrese un número');

while(numero >= 0) {
    alert(numero);
    numero--;
}
//Crea un programa de cuenta progresiva. Pide un número y cuenta desde 0 hasta ese número utilizando un bucle 'while' en la consola del navegador.//
let numero = prompt('Ingrese un número');
let contador = 0;

while(contador <= numero) {
    alert(contador);
    contador++;
}*/

/*Desafíos finales:

//Crea un programa que utilice console.log para mostrar un mensaje de bienvenida.
console.log("Welcome");

//Crea una variable llamada "nombre" y asígnale tu nombre. Luego, utiliza console.log para mostrar el mensaje
// "¡Hola, [tu nombre]!" en la consola del navegador.
let nombre = "Melanie";

console.log(`¡Hola, ${nombre}!`);


//Crea una variable llamada "nombre" y asígnale tu nombre. Luego, utiliza alert para mostrar el mensaje "¡Hola, [tu nombre]!".
alert(`¡Hola, ${nombre}!`);

//Utiliza prompt y haz la siguiente pregunta: ¿Cuál es el lenguaje de programación que más te gusta?.
// Luego, almacena la respuesta en una variable y muestra la respuesta en la consola del navegador.
let lenguaje = prompt("¿Cuál es el lenguaje de programación que más te gusta?");
console.log(lenguaje);

//Crea una variable llamada "valor1" y otra llamada "valor2", asignándoles valores numéricos de tu elección.
// Luego, realiza la suma de estos dos valores y almacena el resultado en una tercera variable llamada "resultado".
// Utiliza console.log para mostrar el mensaje "La suma de [valor1] y [valor2] es igual a [resultado]." en la consola.

let valor1 = parseInt(prompt("Ingresa el valor 1: "));
let valor2 = parseInt(prompt("Ingresa el valor 2: "));
let resultado = valor1 + valor2;
console.log(resultado);

//Crea una variable llamada "valor1" y otra llamada "valor2", asignándoles valores numéricos de tu elección.
// Luego, realiza la resta de estos dos valores y almacena el resultado en una tercera variable llamada "resultado".
// Utiliza console.log para mostrar el mensaje "La diferencia entre [valor1] y [valor2] es igual a [resultado]." en la consola.
resultado = valor1 - valor2;
console.log(resultado);

//Pide al usuario que ingrese su edad con prompt. Con base en la edad ingresada, utiliza un if para verificar si la persona es
// mayor o menor de edad y muestra un mensaje apropiado en la consola.
let edad = prompt("Ingrese su edad: ");
let mensaje = edad >= 18 ? 'Usted es mayor de edad' : 'Usted es menor de edad';
console.log(mensaje);

//Crea una variable "numero" y solicita un valor con prompt.
// Luego, verifica si es positivo, negativo o cero utilizando un if-else y muestra el mensaje correspondiente.
let numero = parseInt(prompt("Ingrese un número: "));
mensaje = numero > 0 ? 'Positivo' : 'Negativo o cero';
console.log(mensaje);

//Utiliza un bucle while para mostrar los números del 1 al 10 en la consola.
let contador = 1;

while (contador <= 10) {
    console.log(contador);
    contador++;
}
//Crea una variable "nota" y asígnale un valor numérico.
// Utiliza un if-else para determinar si la nota es mayor o igual a 7 y muestra "Aprobado" o "Reprobado" en la consola.
let nota = 5;
console.log(nota >= 7 ? 'Aprobado' : 'Reprobado');

//Utiliza Math.random para generar cualquier número aleatorio y muestra ese número en la consola.
console.log(Math.random());

//Utiliza Math.random para generar un número entero entre 1 y 10 y muestra ese número en la consola.
console.log(Math.floor(Math.random()*10)+1);

//Utiliza Math.random para generar un número entero entre 1 y 1000 y muestra ese número en la consola.
console.log(Math.floor(Math.random()*1000)+1);
*/