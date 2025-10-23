type student = {
    name: string;
    point: number;
};
const students: student[] = [
    { name: 'ანა', point: 10 },
    { name: 'ლევანი', point: 8 },
];

const studentsList = document.querySelector('#students-container') as HTMLDListElement;


for (const student of students) {
    const listItem = document.createElement("p");
    
    listItem.innerText = `სახელი:${student.name} - ქულა: ${student.point} `;
  

if (student.point > 9){
        listItem.classList.add('high-achiever')
}
  studentsList.append(listItem);
};
