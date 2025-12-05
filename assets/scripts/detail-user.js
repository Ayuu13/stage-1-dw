function back() {
    window.location.href = "test.html";
}

// Ambil parameter id dari URL
const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get("id");

// Ambil semua project dari localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];

// Cari project dengan id yg sesuai
const user = users.find(p => p.id == userId);

if (user) {
  document.getElementById("detailContainer").innerHTML = `
    <div class="card">
      <h2>${user.name}</h2>
      <p>${user.password}</p>
    </div>
  `;
} else {
  document.getElementById("detailContainer").innerHTML = "<p>User tidak ditemukan</p>";
}
