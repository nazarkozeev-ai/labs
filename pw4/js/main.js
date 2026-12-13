"use strict";
// Практична робота №4. Варіант 1 — Система управління курсами.
function Person(name) { this.name = name; }
Person.prototype.describe = function () { return `Учасник: ${this.name}`; };
function Course(title) { this.title = title; this.students = []; }
Course.prototype.addStudent = function(student) {
  if (!this.students.includes(student)) this.students.push(student);
  if (!student.courses.includes(this)) student.courses.push(this);
};
Course.prototype.getStudents = function () { return this.students.map(s => s.name); };
function Teacher(name) { Person.call(this, name); this.courses = []; }
Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;
Teacher.prototype.addCourse = function(course) { if (!this.courses.includes(course)) this.courses.push(course); };
Teacher.prototype.getCourses = function() { return this.courses.map(c => c.title); };
function Student(name) { Person.call(this, name); this.courses = []; }
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;
Student.prototype.getCourses = function() { return this.courses.map(c => c.title); };
const teacher = new Teacher('Ігор Тупичак');
const student1 = new Student('Назар Козєєв');
const student2 = new Student('Олена Коваль');
const jsCourse = new Course('JavaScript');
const webCourse = new Course('Веброзробка');
teacher.addCourse(jsCourse); teacher.addCourse(webCourse);
jsCourse.addStudent(student1); jsCourse.addStudent(student2);
webCourse.addStudent(student1);
const tests = [
 ['Викладач', teacher.describe()],
 ['Курси викладача', teacher.getCourses().join(', ')],
 ['Студенти JavaScript', jsCourse.getStudents().join(', ')],
 ['Курси Назара', student1.getCourses().join(', ')],
 ['Курси Олени', student2.getCourses().join(', ')],
 ['Прототип Teacher → Person', Object.getPrototypeOf(Teacher.prototype) === Person.prototype],
 ['Прототип Student → Person', Object.getPrototypeOf(Student.prototype) === Person.prototype],
 ['Успадкований метод', typeof student1.describe === 'function']
];
const output = document.getElementById('results');
for (const [label, value] of tests) {
  console.log(`${label}:`, value);
  const item = document.createElement('li');
  const strong = document.createElement('strong'); strong.textContent = `${label}: `;
  item.append(strong, document.createTextNode(String(value)));
  output.appendChild(item);
}
