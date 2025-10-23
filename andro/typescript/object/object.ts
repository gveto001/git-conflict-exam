type Book = {
    title: string;
    author: string;
    year: number;
    isAvailable: boolean;
};

let myFavoriteBook: Book = {
    title: "ვეფხისტყაოსანი",
    author:"შოთა რუსთველი",
    year: 1180,
    isAvailable: true
};


console.log("ჩემი საყვარელი წიგნია:", myFavoriteBook);

console.log("წიგნის სათაური", myFavoriteBook.title);

console.log("ავტორი", myFavoriteBook.author, "წელი", myFavoriteBook.year);

console.log("ხელმისაწვდომია თავდაპირველად?",myFavoriteBook.isAvailable);
myFavoriteBook.isAvailable=false;
console.log("ხელმისაწვდომია ახლა?",myFavoriteBook.isAvailable);


//myFavoriteBook.genre = "პოემა"; // შეცდომა genre არ არსებობს book ტიპში.
//myFavoriteBook.year = "მეთორმეტე საუკუნე"; //შეცდომა string-ს ვერ მიანიჭებ number-ს