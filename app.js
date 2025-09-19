// ===== Question 1 =====
    var age = prompt("Enter your age:");
    if (age >= 18) {
      alert("You are an adult.");
    } else {
      alert("You are a minor.");
    }

    // ===== Question 2 =====
    var num = prompt("Enter a number:");
    if (num > 0) {
      console.log("Positive number");
    } else {
      console.log("Not positive");
    }

    // ===== Question 3 =====
    var num3 = prompt("Enter a number:");
    if (num3 % 2 === 0) {
      alert("Even number");
    } else {
      alert("Odd number");
    }

    // ===== Question 4 =====
    var username = prompt("Enter your username:");
    if (username === "admin") {
      alert("Welcome, admin!");
    } else {
      alert("Access denied.");
    }

    // ===== Question 5 =====
    var n1 = prompt("Enter first number:");
    var n2 = prompt("Enter second number:");
    if (n1 == n2) {
      console.log("Both numbers are the same");
    } else {
      console.log("The numbers are different");
    }

    // ===== Question 6 =====
    var a = prompt("Enter first number:");
    var b = prompt("Enter second number:");
    if (a > b) {
      alert("First is larger");
    } else {
      alert("Second is larger");
    }

    // ===== Question 7 =====
    var num7 = prompt("Enter a number:");
    if (num7 > 100) {
      alert("Too big!");
    } else {
      alert("Within range");
    }

    // ===== Question 8 =====
    var score = prompt("Enter your score:");
    if (score >= 50) {
      console.log("You passed!");
    } else {
      console.log("You failed.");
    }

    // ===== Question 9 =====
    var temp = prompt("Enter temperature:");
    if (temp > 30) {
      alert("It's hot!");
    } else {
      alert("It's not hot.");
    }

    // ===== Question 10 =====
    var num10 = prompt("Enter a number:");
    if (num10 == 0) {
      alert("Zero");
    } else {
      alert("Not zero");
    }

    // ===== Question 11 =====
    var age2 = prompt("Enter your age:");
    if (age2 >= 60) {
      console.log("You are a senior citizen.");
    } else {
      console.log("You are not a senior.");
    }

    // ===== Question 12 =====
    var name = prompt("Enter your name:");
    if (name === "Alice") {
      alert("Hi, Alice!");
    } else {
      alert("You're not Alice!");
    }

    // ===== Question 13 =====
    var pass = prompt("Enter password:");
    if (pass === "12345") {
      console.log("Correct password");
    } else {
      console.log("Wrong password");
    }

    // ===== Question 14 =====
    var hour = prompt("Enter current hour (0-23):");
    if (hour < 12) {
      alert("Good morning!");
    } else {
      alert("Good afternoon!");
    }

    // ===== Question 15 =====
    var num15 = prompt("Enter a number:");
    if (num15 % 5 === 0) {
      console.log("Divisible by 5");
    } else {
      console.log("Not divisible by 5");
    }

    // ===== Question 16 =====
    var play = prompt("Do you want to play a game? (yes/no)");
    if (play === "yes") {
      alert("Let's play!");
    } else {
      alert("Maybe next time!");
    }

    // ===== Question 17 =====
    var color = prompt("Enter a color:");
    if (color === "blue") {
      console.log("Cool choice!");
    } else {
      console.log("Interesting color!");
    }

    // ===== Question 18 =====
    var day = prompt("Enter day of the week:");
    if (day === "Sunday") {
      alert("Weekend!");
    } else {
      alert("Weekday");
    }

    // ===== Question 19 =====
    var fruit = prompt("Enter a fruit:");
    if (fruit === "banana" || fruit === "apple") {
      alert("We have that!");
    } else {
      alert("Sorry, out of stock.");
    }

    // ===== Question 20 =====
    var input = prompt("Type 'start' to begin:");
    if (input === "start") {
      alert("Game started!");
    } else {
      alert("Waiting for input...");
    }
