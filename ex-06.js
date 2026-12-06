let math = Number(prompt("Nhập điểm môn Toán:"));
let physics = Number(prompt("Nhập điểm môn Lý:"));
let chemistry = Number(prompt("Nhập điểm môn Hóa:"));

let average = (math + physics + chemistry) / 3;

console.log("Điểm trung bình 3 môn là: " + average.toFixed(2));