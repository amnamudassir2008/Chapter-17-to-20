// // Problem 1
document.writeln(`<h2> Chapter 17 to 20 Assignmnet</h2> <br>`);
document.writeln(`<h2> Problem 1</h2> <br>`);
let forstprob = [ [],[],[]];
document.writeln(`${forstprob} <br>`)

// Problem 2
document.writeln(`<h2> Problem 2</h2> <br>`);
forstprob = [
[0,1,2,3], 
[1,0,1,2],
[2,1,0,1]
]
document.writeln(`${forstprob[0]} <br> ${forstprob[1]} <br> ${forstprob[2]} <br> `);

// Problem 3
document.writeln(`<h2> Problem 3</h2> <br>`);
for (let num = 1; num<10; num++){
    document.writeln(`${num} <br>  <br> `);
}

// // Problem 4
document.writeln(`<h2> Problem 4</h2> <br>`);
let x = Number (prompt('Write anyone Table'));
let y = Number (prompt('Write a number which you want to start'));
let z = Number (prompt('Write a number which you want to end'));
for(let i=y; i<=z ; i++){
    document.writeln(`${x} x ${i} = ${x*i} <br>`);
}
// Problem 5
document.writeln(`<h2> Problem 5</h2> <br>`);
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
    document.writeln(`${fruits[i]} <br>`);
}
document.writeln(""); 
for (var i = 0; i < fruits.length; i++) {
   document.writeln("Element at index " + i + " is " + fruits[i] + '<br>');
}
// Problem 6
document.writeln(`<h2> Problem 6</h2> <br>`);

// a. Counting

var counting = "";
for (var i = 1; i <= 15; i++) {
    counting += i + ", ";
}
document.writeln("Counting: " + counting + '<br>');

// b. Reverse counting
var reverse = "";
for (var i = 10; i >= 1; i--) {
    reverse += i + ", ";
}
document.writeln("Reverse Counting: " + reverse + '<br>');

// c. Even numbers
var even = "";
for (var i = 0; i <= 20; i += 2) {
    even += i + ", ";
}
document.writeln("Even: " + even + '<br>');

// d. Odd numbers
var odd = "";
for (var i = 1; i < 20; i += 2) {
    odd += i + ", ";
}
document.writeln("Odd: " + odd + '<br>');

// e. Series (k)
var series = "";
for (var i = 2; i <= 20; i += 2) {
    series += i + "k, ";
}
document.writeln("Series: " + series + '<br>');


// // Problem 7
document.writeln(`<h2> Problem 7 </h2> <br>`);
let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
userInput = userInput.toLowerCase();

let found = false;

for (let i = 0; i < A.length; i++) {
    if (A[i] === userInput) {
        document.write(userInput + " is available at index " + i + " in our bakery");
        found = true;
        break;
    }
}
if (found === false) {
    document.write("We are sorry. " + userInput + " is not available in our bakery");
}

// // // Problem 8
document.writeln(`<h2> Problem 8 </h2> <br>`);

let A = [24, 53, 78, 91, 12];

let largest = A[0];

for (let i = 1; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i];
    }
}
document.write("The largest number is: " + largest);

// Problem 9
document.writeln(`<h2> Problem 9 </h2> <br>`);
let B = [24, 53, 78, 91, 12];
let smallest = B[0];
for (let i = 1; i < B.length; i++) {
    if (B[i] < smallest) {
        smallest = B[i];
    }
}
document.writeln("The smallest number is: " + smallest);

// // Problem 10
document.writeln(`<h2> Problem 10 </h2> <br>`);
for (let i = 1; i <= 100; i++) {
    if (i % 5 === 0) {
        document.write(i + "<br>");
    }
}