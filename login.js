const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault(); 

    // Bây giờ mới lấy giá  từ các trường input
    const email = document.getElementById("exampleInputEmail1").value.trim();
    const password = document.getElementById("exampleInputPassword1").value.trim();
    const pattern_email = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const pattern_password = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/;

    if (email === "" || password === "") {
        alert("Hãy nhập đầy đủ các trường");
        return;
    }
    if (!pattern_email.test(email)) {
        alert("Nhập sai định dạng email.");
        return;
    }
    if (!pattern_password.test(password)) {
        alert("Password gồm 6 chữ cái có kí tự hoa thường chữ số và kí tự đặt biệt");
        return;
    }

	localStorage.setItem('loggedInUserEmail', email);

    alert("Đăng nhập thành công! Đang chuyển hướng...");
    
    window.location.href = "index.html"; 
});