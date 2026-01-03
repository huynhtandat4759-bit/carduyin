// ===== KHỞI TẠO =====
let users = JSON.parse(localStorage.getItem("users")) || {};
let currentUser = localStorage.getItem("currentUser");
let diemDangDoi = 0;

// ===== TẠO ADMIN =====
if (!users.admin) {
    users.admin = { pass: "admin123", point: 100000 };
    localStorage.setItem("users", JSON.stringify(users));
}

// ===== ĐĂNG KÝ =====
function register() {
    let u = regUser.value.trim();
    let p = regPass.value.trim();
    if (!u || !p) return alert("Nhập đủ thông tin");
    if (users[u]) return alert("Tài khoản đã tồn tại");
    users[u] = { pass: p, point: 0 };
    save(false);
    alert("Đăng ký thành công");
    location.href = "login.html";
}

// ===== ĐĂNG NHẬP =====
function login() {
    let u = loginUser.value.trim();
    let p = loginPass.value.trim();
    if (users[u] && users[u].pass === p) {
        localStorage.setItem("currentUser", u);
        location.href = (u === "admin") ? "admin.html" : "index.html";
    } else {
        msg.innerText = "Sai tài khoản hoặc mật khẩu";
    }
}

// ===== ĐĂNG XUẤT =====
function logout() {
    localStorage.removeItem("currentUser");
    location.href = "login.html";
}

// ===== LOAD SHOP =====
if (document.getElementById("user")) {
    if (!currentUser) location.href = "login.html";
    user.innerText = currentUser;
    point.innerText = users[currentUser].point;
}

// ===== ĐỔI ĐIỂM =====
function moDoiDiem(diem) {
    if (users[currentUser].point < diem) {
        alert("Không đủ điểm");
        return;
    }
    diemDangDoi = diem;
    chonCard.style.display = "block";
}

// ===== CHỌN CARD → HIỆN CARD =====
function doiCard(loai) {
    users[currentUser].point -= diemDangDoi;
    save(false);

    chonCard.style.display = "none";
    hienCard.style.display = "block";

    tenCard.innerText = loai;
    giaCard.innerText = diemDangDoi;
    maCard.innerText = taoMa();
}

// ===== TẠO MÃ CARD =====
function taoMa() {
    return Math.random().toString(36).substring(2, 12).toUpperCase();
}

// ===== ĐÓNG CARD =====
function dongCard() {
    hienCard.style.display = "none";
    location.reload();
}

// ===== ADMIN =====
function congDiem() {
    if (!users[targetUser.value]) return alert("Không tồn tại");
    users[targetUser.value].point += Number(amount.value);
    save();
}

function truDiem() {
    if (!users[targetUser.value]) return alert("Không tồn tại");
    users[targetUser.value].point -= Number(amount.value);
    save();
}

// ===== SAVE =====
function save(reload = true) {
    localStorage.setItem("users", JSON.stringify(users));
    if (reload) location.reload();
}
