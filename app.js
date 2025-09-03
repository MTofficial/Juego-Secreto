//1. primero necesito crear una lista y agregarle un registro
let listaNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = 0;
numeroSecreto = generarNumeroSecreto(numeroLimite);
console.log(numeroSecreto);
let numeroIntentos = 0;
asignarTextoElemento('p_subtitulo', 'Indica un numero del 1 al 10');

//2. en la segunda iteracion necesito verificar si ese numero existe en la lista
/* esta version esta hecha con do-while para poder verificar el numero entregado, y
    que nos genere un numero nuevo hasta que ese numero no este en la lista.

function excluirNumeros(estaEnLista) {
    do {
        console.log(`el numero ${numeroSecreto} esta en el loop`);
        numeroSecreto = generarNumeroSecreto(numeroLimite);
        console.log(`se genero el numero ${numeroSecreto}`)
        estaEnLista= verificarNumeroEnLista(numeroSecreto);
        
    } while (estaEnLista == true);
    console.log(`se rompio el loop`);
}


//si existe en la lista, debo generar uno nuevo 
function verificarNumeroEnLista(numeroSecreto) {
    if (listaNumerosSorteados.includes(numeroSecreto)) {
        console.log(`el numero ${numeroSecreto} ya esta en la lista`)
        return true;
    } else {
        listaNumerosSorteados.push(numeroSecreto);
        console.log(`el numero ${numeroSecreto} no estaba en la lista`);
        return false;
    }
}
*/

function generarNumeroSecreto(limiteNumero) {

    numeroSecreto = Math.floor(Math.random() * limiteNumero) + 1;
    if (listaNumerosSorteados.includes(numeroSecreto)) {
        console.log(`el numero ${numeroSecreto} ya esta en la lista`)
        return generarNumeroSecreto(limiteNumero);
    } else {
        listaNumerosSorteados.push(numeroSecreto);
        console.log(`el numero ${numeroSecreto} no estaba en la lista`);
        return numeroSecreto;
    }


}

function nuevoJuego() {
    console.log(`monto en lista ${listaNumerosSorteados.length}`);
    if (listaNumerosSorteados.length == numeroLimite) {
        asignarTextoElemento("p_subtitulo", "Todos los numeros sorteados, inicie un nuevo juego");
        document.getElementById('elegirNumero').setAttribute('disabled', true);
        document.getElementById('reiniciar').setAttribute('disabled', true);
        return null;
    } else {
        generarNumeroSecreto(numeroLimite);
        console.log(`lista de numeros ${listaNumerosSorteados}`);
        console.log(numeroSecreto);
        asignarTextoElemento('p_subtitulo', 'Indica un numero del 1 al 10');
        document.getElementById('elegirNumero').removeAttribute('disabled');
        document.getElementById('reiniciar').setAttribute('disabled', true);
        console.log(numeroSecreto);
        numeroIntentos = 0;
    }
}

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.getElementById(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    numeroIntentos++;
    let numeroUsuario = parseInt(document.getElementById('numeroUsuario').value);
    if (numeroSecreto === numeroUsuario) {
        asignarTextoElemento('p_subtitulo', `Haz acertado al numero secreto en ${numeroIntentos} ${numeroIntentos > 1 ? 'intentos' : 'intento'}`);
        document.getElementById('elegirNumero').setAttribute('disabled', 'true');
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroSecreto < numeroUsuario) {
            asignarTextoElemento('p_subtitulo', `el numero ingresado es muy grande, llevas ${numeroIntentos} ${numeroIntentos > 1 ? 'intentos' : 'intento'}`);
        } else {
            asignarTextoElemento('p_subtitulo', `el numero ingresado es muy pequeño, llevas ${numeroIntentos} ${numeroIntentos > 1 ? 'intentos' : 'intento'}`);
        }
    }
    limpiarCaja();
}

function limpiarCaja() {
    document.querySelector('#numeroUsuario').value = '';
}


asignarTextoElemento('h1_tituloPrincipal', 'juego del numero secreto');
