function back() {
    window.location.href = "projects.html";
}

// Ambil parameter id dari URL
const urlParams = new URLSearchParams(window.location.search);
const projectId = urlParams.get("id");

// Ambil semua project dari localStorage
let projects = JSON.parse(localStorage.getItem("projects")) || [];

// Cari project dengan id yg sesuai
const project = projects.find(p => p.id == projectId);

if (project) {
  document.getElementById("detailContainer").innerHTML = `
    <div class="card">
      <img src="${project.image}" alt="${project.name}">
      <h2>${project.name}</h2>
      <p>${project.desc}</p>
    </div>
  `;
} else {
  document.getElementById("detailContainer").innerHTML = "<p>Project tidak ditemukan</p>";
}
