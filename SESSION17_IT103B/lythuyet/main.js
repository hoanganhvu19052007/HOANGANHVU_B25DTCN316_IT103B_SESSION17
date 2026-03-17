// 1. thao tác thêm dữ liệu lên localStorage

localStorage.setItem("userName", "Nguyễn Văn A");
localStorage.setItem("userName", "Nguyễn Văn B");
localStorage.setItem("isMarried", true);

const users = [
  { id: 1, name: "Lê Văn A" },
  { id: 2, name: "Trần Thị C" },
];

// Note: dữu liệu có kiểu object, array, khi lưu lên localStorage sẽ không được vì dữ liệu trên local phải có định dạng json

// chuyển đổi dữ liệu từ dạng js sang json

console.log(JSON.stringify(users));

localStorage.setItem("users", JSON.stringify(users));

// 2. thao tác dọc dữ liệu
console.log("userName: ", localStorage.getItem("userName"));
console.log("age: ", localStorage.getItem("age"));
console.log("ages: ", localStorage.getItem("ages"));

// cách chuyển đổi kiểu json sang js

console.log("JSON đã chuyển đổi: ", JSON.parse(localStorage.getItem("users")));

// 3. thao tác xóa 1 key khỏi local

localStorage.removeItem("age");
localStorage.removeItem("isMarried");

// 4. thao tác xóa tất cả dữ liệu khỏi local
localStorage.clear();
