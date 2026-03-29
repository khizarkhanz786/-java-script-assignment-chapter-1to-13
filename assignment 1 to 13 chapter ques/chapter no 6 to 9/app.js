       //      math expression
// ans no 1
let a = 10;
document.writeln("the value of a is " + a +"<br>")
let incrament = ++a;
document.writeln("now the increament value of a is " + a + "<br>")

let posinc = a++
document.writeln("the value of post increament is " + a + "<br>" )

let predec = --a;
document.writeln("the value of pre decrement is " + a + "<br>")
let posdec = a--
document.writeln("the value of post decrement is " + a + "<br>")
// ans no 2

let b = 2;
let c = 1;
let result = --a - --b + ++b + b--;
document.writeln("the result is " + result + "<br>")
// ans no 3
let username = prompt("enter your name")
document.writeln(username + "  " + " wetcome to visit our website")
// ans no 5
let num = +prompt(" enter the first value ");

if (num == 0) {
    num = 5
}
if(true){
  document.writeln("<br>" + "the table of " + num + "<br>");
  document.writeln(num + " x 1 = " + num * 1 + "<br>");
  document.writeln(num + " x 2 = " + num * 2 + "<br>");
  document.writeln(num + " x 3 = " + num * 3 + "<br>");
  document.writeln(num + " x 4 = " + num * 4 + "<br>");
  document.writeln(num + " x 5 = " + num * 5 + "<br>");
  document.writeln(num + " x 6 = " + num * 6 + "<br>");
  document.writeln(num + " x 7 = " + num * 7 + "<br>");
  document.writeln(num + " x 8 = " + num * 8 + "<br>");
  document.writeln(num + " x 9 = " + num * 9 + "<br>");
  document.writeln(num + " x 10 = " + num * 10 + "<br>" + "<br>");
}


// ans no 6
// a
let sub1 = prompt("please enter the first subject name")
let sub2 = prompt("please enter the second subject name")
let sub3 = prompt("please enter the third subject name")
// ans b
let totalMarkspersubject = 100;
// ans c and d
let marks1 = parseInt(prompt("Enter marks for " + sub1 + ":"))
let marks2 = parseInt(prompt("Enter marks for " + sub2 + ":"))
let marks3 = parseInt(prompt("Enter marks for " + sub3 + ":")) 

let totalobt = marks1 + marks2 + marks3;
let grandtotal = totalMarkspersubject * 3;
let percentage = totalobt * 100 / grandtotal;   

document.writeln(
  `
  <table border="1">
  <tr>
 <th>SUBJECT</th>   
 <th>TOTAL</th>   
 <th>OBT MARKS</th>   
 <th>PERCENTAGE</th>   
  </tr>
  <tr>
  <td>${sub1}</td>
  <td>${totalMarkspersubject}</td>
  <td>${marks1}</td>
  <td>${marks1}%</td>
  </tr> 
  <tr>
  <td>${sub2}</td>
  <td>${totalMarkspersubject}</td>
  <td>${marks2}</td>
  <td>${marks2}%</td>
  </tr>  
  <tr>
  <td>${sub3}</td>
  <td>${totalMarkspersubject}</td>
  <td>${marks3}</td>
  <td>${marks3}%</td>
  </tr> 
  <tr>
  <td colspan="2"><b>Grand Total: ${grandtotal}</b></td>
  <td><b>${totalobt}</b></td>
  <td><b>${percentage.toFixed(2)}%</b></td>
  </tr>
    
  </table>
  `
)
