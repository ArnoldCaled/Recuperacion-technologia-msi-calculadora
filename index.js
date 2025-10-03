document.getElementById("imcForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    if (peso > 0 && altura > 0) {
        const imc = peso / (altura * altura);
        let categoria = "";
        let recomendacion = "";

        if (imc < 18.5) {
            categoria = "Peso bajo";
            recomendacion = "Mejora tu alimentación y consulta a un nutricionista.";
        } else if (imc >= 18.5 && imc <= 24.9) {
            categoria = "Peso normal";
            recomendacion = "¡Muy bien! Mantén una dieta equilibrada y ejercicio regular.";
        } else {
            categoria = "Sobrepeso";
            recomendacion = "Cuida tu alimentación y aumenta tu actividad física.";
        }

        document.getElementById("imcValor").textContent = "Tu IMC es: " + imc.toFixed(2);
        document.getElementById("imcCategoria").textContent = "Categoría: " + categoria;
        document.getElementById("imcRecomendacion").textContent = "Recomendación: " + recomendacion;
    } else {
        alert("Por favor ingresa valores válidos.");
    }
});
