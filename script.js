const form = document.getElementById('bmiForm');
const results =document.getElementById('result');

form.addEventListener("submit",function (event) {
    event.preventDefault();

    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value) / 100;

    if (isNaN(weight) || (isNaN(height)) || height === 0) {
        results.innerText = "Please enter valid values";
        return;
    } 
    const bmi = ((weight) / (height * height)).toFixed(2);


    let category = "";
    if (bmi <  18.5) category = "Underweight";
    else if (bmi < 24.9) category = "Normal Weight";
    else if (bmi < 29.9) category ="Overweight";
    else category = "Obese";

    results.innerText = `Your bmi is ${bmi} (${category})`;
});
