var myFavoriteBook = {
    title: "ვეფხისტყაოსანი",
    author: "შოთა რუსთველი",
    year: 1180,
    isAvailable: true
};
console.log("ჩემი საყვარელი წიგნია:", myFavoriteBook);
console.log("წიგნის სათაური", myFavoriteBook.title);
console.log("ავტორი", myFavoriteBook.author, "წელი", myFavoriteBook.year);
console.log("ხელმისაწვდომია თავდაპირველად?", myFavoriteBook.isAvailable);
myFavoriteBook.isAvailable = false;
console.log("ხელმისაწვდომია ახლა?", myFavoriteBook.isAvailable);
