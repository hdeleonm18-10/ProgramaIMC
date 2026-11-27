function calcularIMC() {
    var peso = parseFloat(document.getElementById("peso").value);
    var altura = parseFloat(document.getElementById("altura").value);

    if (altura > 3) {
        altura = altura / 100;
    }

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        alert("Por favor ingresa un peso y una altura válidos.");
        return;
    }

    var imc = peso / (altura * altura);
    var interpretacion = "";

    if (imc < 18.5) {
        interpretacion = "Bajo peso";
    } else if (imc < 25) {
        interpretacion = "Peso normal";
    } else if (imc < 30) {
        interpretacion = "No obeso (sobrepeso)";
    } else if (imc < 35) {
        interpretacion = "Obeso grado 1";
    } else if (imc < 40) {
        interpretacion = "Obeso grado 2";
    } else {
        interpretacion = "Obeso grado 3";
    }

    document.getElementById("valorIMC").innerText = "Tu IMC es: " + imc.toFixed(1);
    document.getElementById("interpretacion").innerText = "Interpretación: " + interpretacion;
    document.getElementById("resultado").classList.remove("oculto");
}