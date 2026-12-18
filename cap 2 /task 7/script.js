const students = [
    { id: 1, name: "Aarav Sharma", marks: 78, attendance: 92 },
    { id: 2, name: "Priya Verma", marks: 54, attendance: 85 },
    { id: 3, name: "Rohan Mehta", marks: 88, attendance: 95 },
    { id: 4, name: "Neha Gupta", marks: 65, attendance: 88 },
    { id: 5, name: "Kabir Singh", marks: 49, attendance: 76 }
];

const studentWithId3 = students.find(student => student.id === 3);
console.log("1. Student with ID 3:", studentWithId3);

const studentNames = students.map(student => student.name);
console.log("2. Student Names:", studentNames);

const highScorers = students.filter(student => student.marks >= 60);
console.log("3. Students with 60 or more marks:", highScorers);

console.log("4. Name and Marks of each student:");
students.forEach(student => {
    console.log(`   - ${student.name}: ${student.marks} marks`);
});

const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
console.log("5. Total Marks:", totalMarks);

const averageMarks = students.reduce((sum, student, index, arr) => {
    const updatedSum = sum + student.marks;
    return index === arr.length - 1 ? updatedSum / arr.length : updatedSum;
}, 0);
console.log("6. Average Marks:", averageMarks.toFixed(2));