let temp = Number(prompt("Nhập nhiệt độ:"));
let isRain = Boolean(prompt("Có mưa không? (true/false):")) === true;
let activity = isRain ? "Ở nhà" : (temp > 25 ? "Đi chơi" : "Đi dạo");
alert("Hoạt động hôm nay: " + activity);