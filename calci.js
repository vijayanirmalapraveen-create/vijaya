function checkEligibility() {

    let age = parseInt(document.getElementById("age").value);
    let result = document.getElementById("result");

    if (isNaN(age) || age < 0) {
        result.innerHTML = "<p style='color:red;'>Please enter a valid age.</p>";
        return;
    }

    let output = "<h3>Eligibility Result</h3>";

    // Voting
    if (age >= 18)
        output += "✔ Eligible to Vote<br>";
    else
        output += "✘ Not Eligible to Vote<br>";

    // Driving
    if (age >= 18)
        output += "✔ Eligible to Drive<br>";
    else
        output += "✘ Not Eligible to Drive<br>";

    // Drinking
    if (age >= 21)
        output += "✔ Eligible to Drink<br>";
    else
        output += "✘ Not Eligible to Drink<br>";

    // Senior Citizen
    if (age >= 60)
        output += "✔ Senior Citizen<br>";
    else
        output += "✘ Not a Senior Citizen";

    result.innerHTML = output;
}