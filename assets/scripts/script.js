function addProject() {
    window.location.href = "projects.html";
}
function contact() {
    window.location.href = "contact.html";
}
function back() {
    window.location.href = "index.html";
}
function downloadCV() {
    alert("Downloading CV...");
    // Simulasi download file
    window.open("https://example.com/mycv.pdf", "_blank");
}


const projectForm = document.getElementById('projectForm');
const projectList = document.getElementById('projectList');

// let projects = [];
// let projectId = 1;

// LOAD data dari localStorage
let projects = JSON.parse(localStorage.getItem("projects")) || [];

// Hitung ID terakhir (biar tidak reset ke 1)
let projectId = projects.length > 0 ? projects[projects.length - 1].id + 1 : 1;

function saveProjects() {
  localStorage.setItem("projects", JSON.stringify(projects));
}

projectForm.addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('projectName').value;
  const desc = document.getElementById('description').value;
  const imageFile = document.getElementById('image').files[0];

  // Biar gambar bisa tampil
  let imageURL = imageFile ? URL.createObjectURL(imageFile):'https://via.placeholder.com/250';

  // Simpan project ke array
  const project = {
    id: projectId++,
    name,
    desc,
    image: imageURL
  };
  projects.push(project);
  console.log(project);

  saveProjects();

  // Render ulang daftar project
  renderProjects();
  projectForm.reset();
});

function renderProjects() {
  projectList.innerHTML = '';
  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];
    projectList.innerHTML += `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <a href="detail-project.html?id=${p.id}" class="btn">Detail</a>
      </div>
    `;
  }
}

// PENTING: render saat halaman dibuka
renderProjects();