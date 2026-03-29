      //   VARIABLES FOR NUMBER

// ans no 1
let age = " iam 22 year old"
alert(age)

// ans no 2
 let visits = localStorage.getItem('visits');
    visits = Number(visits) + 1 || 1;
    localStorage.setItem('visits', visits);
    alert("You have visited this site " + visits + " times");

// ans no 3
let birthyear = 2004;
document.writeln("my birth year is " + birthyear + "<br>");
document.writeln("data type of my decleared variable is" + typeof birthyear  );

// ans no 4
 let name = prompt("enter your name")
 let producttitle = prompt("enter the product title")
 let quantity = prompt("enter the quantity of product")

 document.writeln("<br>" + name + " " + "orderd the " + " " + quantity  + " " + producttitle)