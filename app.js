var studentScores = [ [], [], [] ];
console.log(studentScores);





var numbers = [24, 53, 78, 91, 12];
var largestNumber = numbers[0];

for (var i = 1; i < numbers.length; i++) {
    if (numbers[i] > largestNumber) {
        largestNumber = numbers[i];
    }
}
console.log("The largest number is " + largestNumber);




for (var dayCount = 1; dayCount <= 10; dayCount++) {
    console.log("Day " + dayCount);
}



var movies = ["Inception", "Avengers", "Titanic", "Interstellar", "Parasite"];

for (var i = 0; i < movies.length; i++) {
    console.log(movies[i]);
}
