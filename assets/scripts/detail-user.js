function back() {
    window.location.href = "test.html";
}

// Ambil parameter id dari URL

// Ambil semua project dari localStorage

// Cari project dengan id yg sesuai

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
