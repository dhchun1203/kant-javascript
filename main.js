// console.log("hello world!");
// console.log(1 + 20);
// console.log([1, 2, 3]);
// console.table([
//   { 과목: "HTML", 점수: 90 },
//   { 과목: "Python", 점수: 80 },
//   { 과목: "Database", 점수: 96 },
// ]);

const nm = "전대환";
let score = 80;
score += 15;

console.log(score);
console.log(nm);

// 자료형
let age = 30;

console.log(typeof 20);
console.log(typeof "hello");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof age);
console.log(typeof null);
console.log(typeof 10n);
console.log(typeof [1, 2, 3]);
console.log(typeof { a: 1 });

let course = "수영기초";
const week = 3;
console.log("강좌: " + course);
console.log(`강좌: ${course}, ${week}주`);
course = "Tennis Basic";
info = [
  { len: course.length },
  { upper: course.toUpperCase() },
  { lower: course.toLowerCase() },
  { include: course.includes("Basic") },
];
console.log(info.include);

console.log("3" + 4);
console.log("3" * 4);

console.clear();

// 연산자
console.log("1 == '1' : ", 1 == "1"); // '1' 숫자로 형을 변환한 후에 비교연산 : true
console.log("1 === '1' : ", 1 === "1"); // '1' 자료형까지 비교연산 : false

console.log(0 == false);

console.log(10 % 3);

console.log(2 ** 10);

console.log(10 / 0);

// 조건문
const score2 = 87;

let grade;

if (score2 >= 90) {
  grade = "A";
} else if (score2 >= 80) {
  grade = "B";
} else {
  grade = "C";
}

console.log(`${score2} 점은 ${grade} 등급`); // () 점은 () 등급

// switch 문
console.clear();
const day = "월";

switch (day) {
  case "월":
  case "화":
  case "수":
  case "목":
  case "금":
    console.log("주말이 아닙니다.");
    break;
  case "토":
  case "일":
    console.log("주말 입니다.");
    break;

  default:
    break;
}

// 삼항 연산자
console.clear();

const age2 = 18;

// 반복문
// for (let index = 0; index < array.length; index++) {
//     const element = array[index];

// }

let a = 1;

console.log(a++);
console.log(a);

let b = 1;
console.log(++b);
console.log(--b);

for (let i = 0; i < 5; i++) {
  console.log(i);
}
console.clear();

let amount = 1000;
let months = 0;

while (amount < 10000) {
  amount *= 1.1;
  months++;
}

console.log(`${months}개월 뒤에 ${amount}원이 됩니다.`);
