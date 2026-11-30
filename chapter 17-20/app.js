// Q1

 var multidiaArray = [["fatiq" , "Kashif"] , ["18" , "20"]];

console.log(multidiaArray[0] + "<br>");

// Q2

var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];

console.log(matrix[0] + "<br>");
console.log(matrix[1] + "<br>");
console.log(matrix[2]);

// Q3

for (var i = 1; i <= 10; i++) {
    console.log(i + "<br>");
}

// Q4

var number = +prompt("Enter table number:");
var length = +prompt("Enter table length:");

for (var i = 1; i <= length; i++) {
    console.log (number + " x " + i + " = " + (number * i) + "<br>");
}

// Q5

var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
    console.log(fruits[i] + "<br>");
}

// Q6

console.log ("<h3>Counting:</h3>");

for (var i = 1; i <= 15; i++) {
    console.log (i + ", ");
}

// Q7

var A = ["cake", "apple pie", "cookie", "chips", "patties"];

var userInput = prompt("Welcome! What do you want to order?");

var found = false;

for (var i = 0; i < A.length; i++) {

    if (A[i] === userInput) {
        found = true;
        break;
    }
}

if (found) {
    alert(userInput + " is available in our bakery.");
} else {
    alert(userInput + " is not available in our bakery.");
}

// Q8

var A = [24, 53, 78, 91, 12];

var largest = A[0];

for (var i = 1; i < A.length; i++) {

    if (A[i] > largest) {
        largest = A[i];
    }
}

console.log ("Largest Number is: " + largest);

// Q9

var A = [24, 53, 78, 91, 12];

var smallest = A[0];

for (var i = 1; i < A.length; i++) {

    if (A[i] < smallest) {
        smallest = A[i];
    }
}

console.log ("Smallest Number is: " + smallest);


// Q10


for (var i = 5; i <= 100; i += 5) {
    console.log (i + "<br>");
}