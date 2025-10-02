let value = prompt("Nhập giá trị:");
let unit = prompt("Nhập đơn vị (C cho Celsius, F cho Fahrenheit):");
let result;
switch (unit) {
    case "C":
        if (value < -273) {
            result = "Nhiệt độ không hợp lệ (dưới -273.15°C là không tồn tại).";
        } else {
        result = (value * 9/5) + 32 + " °F";
        }
        break;
    case "F":
        if (value < -459.67) {
            result = "Nhiệt độ không hợp lệ (dưới -459.67°F là không tồn tại).";
        } else {
        result = (value - 32) * 5/9 + " °C";
        }
        break;
    default:
        result = "Đơn vị không hợp lệ";
}
alert("Kết quả: " + result);