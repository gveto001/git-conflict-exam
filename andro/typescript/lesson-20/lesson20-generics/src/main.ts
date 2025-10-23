console.log("--- პრობლემა: კოდის გამეორება ---");

// ეს ფუნქცია მუშაობს მხოლოდ სტრინგების მასივზე
function getFirstString(arr: string[]): string {
    return arr[0];
}

// ეს ფუნქცია მუშაობს მხოლოდ რიცხვების მასივზე
function getFirstNumber(arr: number[]): number {
    return arr[0];
}

console.log("კოდი მუშაობს, მაგრამ მეორდება, რაც ცუდი პრაქტიკაა.");


console.log("\n--- გამოსავალი: ჯენერიკ ფუნქცია ---");

// "T" არის ტიპის პარამეტრი, როგორც უნივერსალური კონტეინერი
function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0];
}

const stringArray = ["ვაშლი", "მსხალი", "ატამი"];
const numberArray = [10, 20, 30];
const booleanArray = [true, false, true];

// ვიყენებთ ერთსა და იმავე ჯენერიკ ფუნქციას სხვადასხვა ტიპის მასივებისთვის
const firstString = getFirstElement(stringArray); // TS ხვდება, რომ firstString არის string
const firstNumber = getFirstElement(numberArray); // TS ხვდება, რომ firstNumber არის number
const firstBoolean = getFirstElement(booleanArray); // TS ხვდება, რომ firstBoolean არის boolean

console.log(`პირველი სტრინგი: ${firstString}`);
console.log(`პირველი რიცხვი: ${firstNumber}`);
console.log(`პირველი ბულიანი: ${firstBoolean}`);