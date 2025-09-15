var num = +prompt("Enter any number")
var check = num % 2
if (!isNaN(num)) {
    if (check === 0) {
        alert("The Number " + num + " is Even")
    } else {
        alert("The Number " + num + " is Odd")
    }
} else {
    alert("Please Enter a Number!")
}