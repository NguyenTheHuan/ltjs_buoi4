let score = prompt("Nhập điểm (0-100):");
let grade;
switch (true) {
    case (score >= 90 && score <= 100):
        grade = "Giỏi";
        break;
    case (score >= 70 && score < 90):
        grade = "Khá";
        break;
    case (score > 50 && scoer < 70):
        grade = "Trung bình";
        break;
    case (score <50):
        grade = "Yếu";
        break;
    default:
        grade = "Điểm không hợp lệ";
}
alert("Xếp loại: " + grade);