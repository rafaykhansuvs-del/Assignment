// Q no 1:

let score = Number(prompt("Enter your score:"));
if (score >= 90 && score <= 100) {
    console.log("Excellent");
}
else if (score >= 60 && score <= 85) {
    console.log("Good");
}
else if (score >= 50 && score <= 65) {
    console.log("Nice");
}
else if (score >= 0 && score <= 40) {
    console.log("Fail");
 }
else{
    console.log("Invalid number");
}


// Q no 2:

// let day = prompt("Enter a Day:").toLowerCase();
// switch (day) {
//     case "Monday":
//     case "Tuesday":
//     case "Wednesday":
//     case "Thursday":
//     case "Friday":
//         console.log("Weekday.");
//         break;
//     case "Saturday":
//     case "Sunday":
//         console.log("Weekend.");
//         break;
//     default:
//         console.log("Invalid Day.");
// }
