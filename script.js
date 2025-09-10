let tamil = parseInt(prompt("Enter your tamil mark:"));
let english = parseInt(prompt("Enter your english mark:"));
let maths = parseInt(prompt("Enter your maths mark:"));
let physics = parseInt(prompt("Enter your physics mark:"));
let chemistry = parseInt(prompt("Enter your chemistry mark:"));
let computer = parseInt(prompt("Enter your computer mark:"));

let total = tamil + english + maths + physics + chemistry + computer;

let average = total / 6;

if (average >= 90 && average <= 100) {
    alert("Grade A+");
}
else if (average >= 80 && average < 90) {
    alert("Grade A");
}
else if (average >= 70 && average < 80) {
    alert("Grade B");
}
else if (average >= 60 && average < 70) {
    alert("Grade C");
}
else if (average >= 50 && average < 60) {
    alert("Grade D");
}
else if (average < 50) {
    alert("Grade F");
}




