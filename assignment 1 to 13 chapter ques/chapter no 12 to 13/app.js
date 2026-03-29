// if else else if statement testng conditions

// ans no 1
let input = prompt("Ek character enter karein:");
let code = input.charCodeAt(0);

if (code >= 48 && code <= 57) {
    console.log("Input ek Number hai.");
} else if (code >= 65 && code <= 90) {
    console.log("Input ek Uppercase Letter hai.");
} else if (code >= 97 && code <= 122) {
    console.log("Input ek Lowercase Letter hai.");
} else {
    console.log("Input koi special character ya symbol hai.");
}
// ans no 2
let num1 = parseInt(prompt("enter the first value"))
let num2 = parseInt(prompt("enter the second  value"))
if(num1 > num2){
    document.writeln("your first value is greater than second value")
}else if(num2 > num1){
        document.writeln("your second value is greater than first value value")

}else{
    document.writeln("your first and second value is same")
}

// ans no 3 
let number = parseInt(prompt("enter the any number"))
if(number > 0){
    document.writeln('your number is positive')
}else if(number < 0){
        document.writeln('your number is negative')
}else {
    document.writeln("your number is zero 0")
}
// ans no 5 
let correctpassword = "123456"
let userpassword =prompt("enter your passward")
if(! userpassword){
    alert("please enter your password")
}else if (userpassword === correctpassword){
    alert("Correct! The password you entered matches the original password");
}else{
    alert("incorrect password")
}

// ans no 6
let  greeting;
let hour = prompt("enter the hour");
if(hour >= 18){
    greeting = "good day sir"
}else{
    greeting ="good evening sir"
}
document.writeln(greeting)

// ans no 7
let time = parseInt(prompt("Enter time in 24-hour format (e.g., 1900 for 7pm):"));

if (time >= 0 && time < 1200) {
    alert("Good Morning!");
} 
else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon!");
} 
else if (time >= 1700 && time < 2100) {
    alert("Good Evening!");
} 
else if (time >= 2100 && time <= 2359) {
    alert("Good Night!");
} 
else {
    alert("Invalid time entered! Please enter between 0000 and 2359.");
}