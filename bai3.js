let year = prompt("Nhập năm muốn kiểm tra:");
if (year <= 0 || isNaN(year)) {
    alert("Năm không hợp lệ");
} else if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    alert(year + " là năm nhuận");
} else {
    alert(year + " không phải là năm nhuận");
}