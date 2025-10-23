// იმპორტი utils.ts ფაილიდან
// ფიგურულ ფრჩხილებში ვწერთ, კონკრეტულად რისი იმპორტი გვინდა
// './utils' არის ფარდობითი მისამართი. .ts-ის დაწერა არ არის საჭირო.
import { projectName, printUserInfo } from './utils.js';
// ახლა შეგვიძლია თავისუფლად გამოვიყენოთ იმპორტირებული ელემენტები
console.log(`პროექტის სახელი: ${projectName}`);
const myUser = {
    name: "სალომე",
    age: 25
};
printUserInfo(myUser);
//# sourceMappingURL=main.js.map