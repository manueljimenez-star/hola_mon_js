function saluda () {
    let elementMessenge = document.getElementById("myMessege");
    elementMessenge.innerHTML = "¡Hola mundo! Has clicado el botón!";
}

function viewText(){
    var textoIngresado = document.getElementById("textInput").value;
    alert(textoIngresado);
}