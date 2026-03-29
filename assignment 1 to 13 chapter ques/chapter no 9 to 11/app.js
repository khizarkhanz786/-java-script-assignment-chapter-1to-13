//  user input and conditional statement
// ans no 1
let city = prompt(" enter the city")

if(city == "karachi"){
    document.writeln("welcomm to karachi the city of light" + "<br>")
}else{
    document.writeln("welcom to " + city + "<br>")
}

// ans no 2
let gender = prompt("please enter your gender")
if(gender == "male"){
    document.writeln("good morning sir")
}else{
    document.writeln("good morning ma'am")
}
// ans no 3
let traffic_color = prompt("enter the color of traffic signal")
if(traffic_color == "red"){
    alert("must stop")
}else if(traffic_color == "yellow"){
    alert("ready to move")
}else{
    alert("move now")
}

// ans no 4
let petrol = +prompt("whats the reamaining fuel in car")
if(petrol <= 0.25){
    document.writeln("please refel the fuel in your car")
}else{
    document.writeln("your car have enough fuel but not long road")
}
// ans no 7
let secretnum = 7
let usernum = parseInt(prompt("guess the number 1 to 10"))
if(usernum === secretnum){
    document.writeln(" damn! you are correct")
}else if (usernum + 1 === secretnum){
    document.writeln(" you are very close")
}else{
    document.writeln("try again")
}
// ans no 8
let num = parseInt(prompt("enter yhe any number"))
if(num % 3 === 0){
    document.writeln("this number is divided by 3")
}else{
        document.writeln("this number is not divided by 3")
}
// ans no 9
let n = parseInt(prompt("if you can check the even/odd number than enter any number"))
if(n % 2 ===0){
    alert("this is an odd number")
}else{
    alert("this is an even number ")
}