let age = prompt("Nhập tuổi của bạn:");
if (age < 18) {
    alert("Trẻ em")
} else if (age => 18 && age <= 30) {
    alert("Thanh niên") 
} else if (age > 30 && age <= 50) {
    alert("Trung niên")
} else {
    alert("Cao tuổi") 
}