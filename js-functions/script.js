// =====================================
// ЗАДАНИЕ 1. Среднее количество страниц
// =====================================

const books = [
    {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        numberOfPages: 281,
        genre: "Fiction",
        awards: ["Pulitzer Prize", "Brotherhood Award", "Paperback of the Year"]
    },
    {
        title: "1984",
        author: "George Orwell",
        numberOfPages: 328,
        genre: "Dystopian",
        awards: ["Prometheus Hall of Fame Award", "Time's Top 100 Novels"]
    },
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        numberOfPages: 180,
        genre: "Classic",
        awards: ["Modern Library's Top 100", "National Book Award Nominee"]
    },
    {
        title: "Moby Dick",
        author: "Herman Melville",
        numberOfPages: 635,
        genre: "Adventure",
        awards: ["Regarded as a Great American Novel", "Part of the Western Canon"]
    },
    {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        numberOfPages: 432,
        genre: "Romance",
        awards: ["BBC's Big Read", "Guardian's 100 Best Novels"]
    }
];

function calculateAveragePages (books){
   let totalNumberOfPages = 0;
   for (let i = 0; i<books.length; i++){
    totalNumberOfPages += books[i].numberOfPages;
   }
   
   return totalNumberOfPages/books.length;
}

// Проверка функции
const averagePages = calculateAveragePages(books);
console.log("Среднее количество страниц:", averagePages);

// =====================================
// ЗАДАНИЕ 2. Повторение строки n раз
// =====================================

// let str = "hello";
// let n = 3;

function repeatString (str, n){
    let result = "";

    for (let i = 0; i<n; i++){
        result += str;
    }
    return result;
}

// Проверка функции
console.log(repeatString("hello", 3));


// =====================================
// ЗАДАНИЕ 3. Среднее значение чисел
// =====================================

function calculateAverage(arr){
    let total = 0;
    for (let i = 0; i<arr.length; i++){
        total += arr[i];
    }

    return total/arr.length;
}

// Проверка функции
let arr = [10, 20, 30, 40, 50, 60];
console.log(calculateAverage(arr));

// =====================================
// ЗАДАНИЕ 4. Чётные числа из массива
// =====================================
function countEvenNumbers (numArr){
    let evenNums = [];

    for (let i = 0; i<numArr.length; i++){
        if (numArr[i]%2===0){
            evenNums.push(numArr[i]);
        }
    }
    return evenNums;
}

// Проверка функции
let numArr = [1, 2, 3, 4, 5, 6];
console.log(countEvenNumbers(numArr));


