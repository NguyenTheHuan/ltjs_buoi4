let number = prompt("Nhập ngày trong tuần:");
let result;
switch (number) {
    case "1":
        result = ("Thứ hai");
        break;
    case "2":
        result = ("Thứ ba");
        break;
    case "3":
        result = ("Thứ tư");
        break;
    case "4":
        result = ("Thứ năm");
        break;
    case "5":
        result = ("Thứ sáu");
        break;
    case "6":
    case "7":
        result = ("Nghỉ ngơi");
        break;
    default:
        result = ("Ngày không hợp lệ, vui lòng nhập số từ 1-7");
}
alert(result);