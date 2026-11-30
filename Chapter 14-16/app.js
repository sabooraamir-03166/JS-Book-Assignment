// Q1

var studentNames = ["saboor", "ali", "ahmed", "sara"];

// Q2

var studentNames = new Array();

// Q3

var fruits = ["Apple", "Mango", "Banana", "Orange"];

// Q4

var numbers = [10, 20, 30, 40, 50];

// Q5

var booleanArray = [true, false, true, false];

// Q6

var mixedArray = ["Saboor", 17, true, 50.5];

// Q7

var qualifications = [
    "SSC",
    "HSC",
    "BCS",
    "BS",
    "BCOM",
    "MS",
    "M. Phil.",
    "PhD"
];

document.write("<h2>Qualifications:</h2>");

for (var i = 0; i < qualifications.length; i++) {
    document.write(qualifications[i] + "<br>");
}

// Q8

var studentNames = ["Ali", "Ahmed", "Sara"];

var scores = [420, 380, 450];

var totalMarks = 500;

for (var i = 0; i < studentNames.length; i++) {

    var percentage = (scores[i] / totalMarks) * 100;

    document.write(
        "Score of " + studentNames[i] +
        " is " + scores[i] +
        ". Percentage: " + percentage + "%<br>"
    );
}


// Q9

var colors = ["Red", "Green", "Blue"];

document.write(colors + "<br><br>");

// a. Add color at beginning
var color1 = prompt("Enter a color to add at beginning:");

colors.unshift(color1);

document.write("After adding at beginning: " + colors + "<br><br>");

// b. Add color at end
var color2 = prompt("Enter a color to add at end:");

colors.push(color2);

document.write("After adding at end: " + colors + "<br><br>");

// c. Add two colors at beginning
colors.unshift("Yellow", "Purple");

document.write("After adding two colors: " + colors + "<br><br>");

// d. Delete first color
colors.shift();

document.write("After deleting first color: " + colors + "<br><br>");

// e. Delete last color
colors.pop();

document.write("After deleting last color: " + colors + "<br><br>");

// f. Add color at desired index
var index = +prompt("Enter index where you want to add color:");

var newColor = prompt("Enter color name:");

colors.splice(index, 0, newColor);

document.write("After adding at desired index: " + colors + "<br><br>");

// g. Delete colors from desired index
var deleteIndex = +prompt("Enter index from where you want to delete:");

var deleteCount = +prompt("How many colors do you want to delete?");

colors.splice(deleteIndex, deleteCount);

document.write("After deleting colors: " + colors);



// Q10


var scores = [320, 450, 120, 280, 400];

scores.sort(function (a, b) {
    return a - b;
});

document.write("Sorted Scores: " + scores);



// Q11


var arr = ["This ", " is ", " my ", " cat"];

var singleString = arr.join("");

document.write(singleString);


// Q12

var arr = ["This ", " is ", " my ", " cat"];

var singleString = arr.join("");

document.write(singleString);

// Q13

var devices = [];

devices.push("Keyboard");
devices.push("Mouse");
devices.push("Monitor");

document.write("Array: " + devices + "<br>");

document.write("Accessing Values:<br>");

document.write(devices.shift() + "<br>");
document.write(devices.shift() + "<br>");
document.write(devices.shift() + "<br>");


// Q14


var devices = [];

devices.push("Keyboard");
devices.push("Mouse");
devices.push("Monitor");

document.write("Array: " + devices + "<br>");

document.write("Accessing Values:<br>");

document.write(devices.pop() + "<br>");
document.write(devices.pop() + "<br>");
document.write(devices.pop() + "<br>");


// Q15


var manufacturers = [
    "Apple",
    "Samsung",
    "Motorola",
    "Nokia",
    "Sony",
    "Haier"
];

document.write("<select>");

for (var i = 0; i < manufacturers.length; i++) {

    document.write(
        "<option>" + manufacturers[i] + "</option>"
    );

}

document.write("</select>");
