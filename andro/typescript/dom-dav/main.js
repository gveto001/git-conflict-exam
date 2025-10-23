var students = [
    { name: 'ანა', point: 10 },
    { name: 'ლევანი', point: 8 },
];
var studentsList = document.querySelector('#students-container');
for (var _i = 0, students_1 = students; _i < students_1.length; _i++) {
    var student = students_1[_i];
    var listItem = document.createElement("p");
    listItem.innerText = "\u10E1\u10D0\u10EE\u10D4\u10DA\u10D8:".concat(student.name, " - \u10E5\u10E3\u10DA\u10D0: ").concat(student.point, " ");
    if (student.point > 9) {
        listItem.classList.add('high-achiever');
    }
    studentsList.append(listItem);
}
;
