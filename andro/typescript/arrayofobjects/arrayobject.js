var students = [
    { id: 1, firstName: "ანა", isPassed: true },
    { id: 2, firstName: "გიორგი", isPassed: false },
    { id: 2, firstName: "მარიამი", isPassed: true },
];
console.log("სტუდენტების სია:", students);
var secondstudent = students[1];
console.log("მეორე სტუდენტის ობიექტი", secondstudent);
var secondstudentname = students[1].firstName;
console.log("მეორე სტუდენტის სახელია:", secondstudent);
var thirdstudentstatus = students[2].isPassed;
console.log("ჩაბარა მესამე სტუდენტმა?", thirdstudentstatus);
console.log("--- სტუდენტების სახელები ---");
for (var _i = 0, students_1 = students; _i < students_1.length; _i++) {
    var Student = students_1[_i];
    console.log(Student.firstName);
}
;
var newStudent = {
    id: 4,
    firstName: "სანდრო",
    isPassed: false
};
students.push(newStudent);
console.log("--- ახალი სტუდენტის დამატების შემდეგ ---");
console.log(students);
