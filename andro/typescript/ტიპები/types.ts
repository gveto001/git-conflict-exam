//string ტიპი ტექსტური ინფორმაციისთვის
let schoolName: string = "ქუთაისის ნ17 საჯარო სკოლა";
let greeting: string = "მოგესალმებით typescript-ის სამმყაროში";

console.log(schoolName);
console.log(greeting);

//number ტიპი რიცხვითი ინფორმაციისთვის
let studentcount: number = 15;
let averagescore: number = 8.5;
let roomtemperature: number = -2;

console.log(studentcount);
console.log(averagescore);

//boolean  ტიიპი true/false მნიშვნელობებისთვის
let isLessonActivate: boolean = true;
let hasPassedExam: boolean = false;

console.log(isLessonActivate);
console.log(hasPassedExam);

//any ტიპი - ვცდილობთ ტავი ავარიდოთ
let something: any = "ეს არის ტექსტი";
something = 100;              //შეცდომა არ არის
something = true;             //შეცდომა არ არის
console.log(something);


let city = "ქუთაისი"; //ჩვენ არ დაგვიწერია :string მაგრამ vs code-ში თუ მაუსს მივიტანთ city-სტან გვიჩვენებს
let currentyear = 2025;//აქაც, typescript-ი ხვდება რომ ეს number-ია

let favColor = "ყვითელი";

let siblings = 2;

let islearningwell = true;

console.log(favColor);
console.log(siblings);
console.log(islearningwell);
