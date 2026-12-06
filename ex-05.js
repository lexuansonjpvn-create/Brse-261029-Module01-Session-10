const EXCHANGE_RATE = 25000; // Tỷ giá: 1$ = 25.000 đ

let usd = Number(prompt("Nhập số tiền Đô la Mỹ ($):"));
let vnd = usd * EXCHANGE_RATE;

console.log(`${usd}$ = ${vnd.toLocaleString("vi-VN")} đ`);