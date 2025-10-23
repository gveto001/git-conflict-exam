import Student from "./student.ts";

console.log("---სტუდენტების ჩმონათვალი:---");

const Ann = new Student("ანა", "ბაზაძე", 18);
const Luka = new Student("ლუკა", "ხელაძე", 17);

console.log("-სტუდენტები-");
console.log("პირველი სტუდენტის სახელია:",Ann.name);
console.log("პირველი სტუდენტის გვარია:",Ann.LName);
console.log("პირველი სტუდენტის ასაკია:",Ann.age);
console.log("მეორე სტუდენტის სახელია:",Luka.name);
console.log("მეორე სტუდენტის გვარია:",Luka.LName);
console.log("მეორე სტუდენტის ასაკია:",Luka.age);