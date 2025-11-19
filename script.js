document.addEventListener("DOMContentLoaded", () => {
    const num1Input = document.getElementById("num1");
    const num2Input = document.getElementById("num2");
    const sumButton = document.getElementById("sumButton");
    const resultElement = document.getElementById("result");

    sumButton.addEventListener("click", () => {
        const value1 = parseFloat(num1Input.value);
        const value2 = parseFloat(num2Input.value);

        if (isNaN(value1) || isNaN(value2)) {
            resultElement.textContent = "Ingresa ambos números";
            resultElement.style.color = "#ffb347"; // mensaje suave
            return;
        }

        const sum = value1 + value2;
        resultElement.textContent = sum;
        resultElement.style.color = "#ffffff"; // vuelve al color normal
    });
});
