let a = prompt("Nhập số a:");
let b = prompt("Nhập số b:");
let operator = prompt("Nhập phép toán (+, -, *, /):");
let result;
switch (operator) {
    case "+":
        result = a + b;
        break;
    case "-":
        result = a - b;
        break;
    case "*":
        result = a * b;
        break;
    case "/":
        if (b !== 0) {
            result = a / b;
        } else {
            result = "Lỗi: vui lòng nhập 1 số b khác 0";
        }
        break;
    default:
        result = "Phép toán không hợp lệ";
}