// String
let studentName = 'Fong';
// Number
let studentAge = 20;
// Boolean
let isGraduated = false;
// Array
let scores = [85, 90, 78, 92, 88];
// Object
let studentInfo = {
    id: '67151964',
    name: studentName,
    age: studentAge,
    isGraduated: isGraduated,
    scores: scores
};

// ใช console.log() และแสดงบนหนา 
console.log('Student Name:', studentInfo.name);
console.log('Student Age:', studentInfo.age);
console.log('Is Graduated:', studentInfo.isGraduated);
console.log('Scores:', studentInfo.scores);

// ทดสอบการแปลงชนิดขอมูล
let numString = "123.45";
let number = 500;

// parseInt() แปลงเป็นจำนวนเต็ม
let intValue = parseInt(numString);
console.log("parseInt:", intValue, typeof intValue);

// parseFloat() แปลงเป็นเลขทศนิยม
let floatValue = parseFloat(numString);
console.log("parseFloat:", floatValue, typeof floatValue);

// String() แปลงตัวเลขเป็นข้อความ
let stringValue = String(number);
console.log("String:", stringValue, typeof stringValue);