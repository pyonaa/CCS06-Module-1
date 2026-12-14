
interface Student {
    name: string;
    course: string;
}

const student: Student = {
    name: "Ana",
    course: "BSIT"
};

const studentName: string = "Ana";

let age: number = 20;

const enrolled: boolean = true;

function welcome(name: string): string {
    return `Welcome, ${name}!`;
}

console.log(welcome(studentName));
//age = "twenty"; // Type error if uncommented

console.log(student.course);
