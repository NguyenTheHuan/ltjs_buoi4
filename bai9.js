let role = prompt("Nhập vai trò của bạn (admin, user, guest):");
let age = prompt("Nhập tuổi của bạn:");
let message;
if (role === "admin" || (age >= 18 && role === "user")) {
        message = "Được truy cập";
      } else {
        message = "Không được truy cập";
      }
alert("Quyền truy cập: " + message);