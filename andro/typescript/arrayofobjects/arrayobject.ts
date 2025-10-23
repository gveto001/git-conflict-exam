type Student = {
    id: number;
    firstName: string;
    isPassed: boolean;
};

let students: Student[] = [
    { id: 1, firstName: "ანა", isPassed: true },
    { id: 2, firstName: "გიორგი", isPassed: false },
    { id: 2, firstName: "მარიამი", isPassed: true },

];
console.log("სტუდენტების სია:", students);

let secondstudent: Student = students[1];
console.log("მეორე სტუდენტის ობიექტი", secondstudent);

let secondstudentname: string = students[1].firstName;
console.log("მეორე სტუდენტის სახელია:", secondstudent);

let thirdstudentstatus: boolean = students[2].isPassed;
console.log("ჩაბარა მესამე სტუდენტმა?", thirdstudentstatus);


console.log("--- სტუდენტების სახელები ---");
for (const Student of students) {
    console.log(Student.firstName);
};

 let newStudent: Student= {
    id:4,
    firstName:"სანდრო",
    isPassed: false
 };

 students.push(newStudent);

 console.log("--- ახალი სტუდენტის დამატების შემდეგ ---");
 console.log(students);