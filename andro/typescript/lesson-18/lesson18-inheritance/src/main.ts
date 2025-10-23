// main.ts
import Employee from './employee.ts';
import Manager from './manager.ts';

const emp1 = new Employee("ნათია", 2000);
const man1 = new Manager("გიორგი", 4500, "IT დეპარტამენტი");

console.log("--- ჩვეულებრივი თანამშრომელი ---");
console.log(emp1.getDetails());

console.log("--- მენეჯერი ---");
// man1 ობიექტს აქვს წვდომა როგორც მშობლის (name), ასევე საკუთარ (department) თვისებებზე
console.log(man1.name); 
console.log(man1.department); 
console.log(man1.getDetails()); // გამოიძახებს Manager-ის გადაფარულ მეთოდს

document.body.innerHTML = `
    <p>${emp1.getDetails()}</p>
    <p>${man1.getDetails()}</p>
`;