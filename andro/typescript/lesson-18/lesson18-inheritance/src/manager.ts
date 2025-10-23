// Manager.ts - შვილობილი კლასი
import Employee from './employee.ts'; // ვაიმპორტებთ მშობელ კლასს

export default class Manager extends Employee {
    // ვამატებთ ახალ, მხოლოდ მენეჯერისთვის დამახასიათებელ თვისებას
    constructor(
        name: string,
        salary: number,
        public department: string // ახალი თვისება
    ) {
        // "super()" იძახებს მშობელი კლასის (Employee) constructor-ს
        // და გადასცემს მას name-ს და salary-ს, რათა მან თავისი ნაწილი შეასრულოს.
        // super() ყოველთვის პირველი უნდა იყოს constructor-ში.
        super(name, salary);
    }

    // ჩვენ შეგვიძლია მშობლის მეთოდი "გადავფაროთ" (Override)
    // და დავამატოთ ახალი ინფორმაცია
    getDetails(): string {
        const baseDetails = super.getDetails(); // ვიძახებთ მშობლის getDetails() მეთოდს
        return `${baseDetails}, დეპარტამენტი: ${this.department}`;
    }
}