function calculateCalories() {
    var gender = document.getElementById("gender").value;
    var age = parseInt(document.getElementById("age").value);
    var height = parseInt(document.getElementById("height").value);
    var weight = parseInt(document.getElementById("weight").value);
    var activity = parseFloat(document.getElementById("activity").value);
if (weight && height && age){
    let bmr;
    if (gender === "male") {
        bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
        bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }

    let calories = bmr * activity;

    document.getElementById("result").innerHTML =
       " <p>" + calories.toFixed(0) + " kcal</p>";
       localStorage.setItem("calorieResult",calories.toFixed(0));
}else{
    document.getElementById("result").innerHTML =
    "<p> there is no input <p>"
}
}
const showBtn = document.getElementById('calculate-btn');
const hiddenBtn = document.getElementById('hiddenButton');
showBtn.addEventListener('click', () => {hiddenBtn.classList.remove('hidden');
});