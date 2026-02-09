class Student{
    constructor(name , marks){
        this.name = name ;
        this.marks = marks ;
    }
}
const s1 = new Student("Abhi" , 85);
const s2 = new Student("Ravi" , 95);
const s3 = new Student("Vijay" , 75);
const s4 = new Student("Ajay" , 90);
const s5 = new Student("Suresh" , 80);
const s6 = new Student("Mahesh" , 70);
let students = [s1 , s2 , s3 , s4 , s5 , s6];
students.sort((a , b) => b.marks - a.marks); // sorting in descending order
const fourthHighest = students[3];
console.log("4 th highest marks" , fourthHighest.name , fourthHighest.marks);