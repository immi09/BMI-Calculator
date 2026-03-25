const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const height = document.querySelector("#height").value;
  const weight = document.querySelector("#weight").value;
  const result = document.querySelector("#result");

  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);

  if (height === "" || height <= 0 || isNaN(height)) {
    result.innerHTML = `Please enter valid HEIGHT `;
  } 
  else if (weight === "" || weight <= 0 || isNaN(weight)) {
    result.innerHTML = `Please enter valid WEIGHT `;
} 
else if (bmi < 18.6){ 
  result.innerHTML =
    `Your BMI is ${bmi} and you are Under weight`;
}
else if (bmi < 24.9) {
  result.innerHTML =
    `Your BMI is ${bmi} and you are Normal Range`;
}
else {
  result.innerHTML =
    `Your BMI is ${bmi} and you are Overweight`;
}
});
