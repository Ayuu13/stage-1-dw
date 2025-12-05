function contact(){
    window.location.href = "contact.html"    
}

// AMBIL ELEMENT
const userForm = document.getElementById('userForm')
const userList = document.getElementById('userList')

// STATE MANAGEMENT
// let users = [] // utk simpan data user
// let userId = 1 // id utk user

// LOAD data dari local storage
let users = JSON.parse(localStorage.getItem("users")) || []

// Hitung ID terakhir (biar tidak reset ke 1)
let userId = users.length > 0 ? users[users.length - 1].id + 1 : 1;

// function: utk save data user
function submitUser () {
    localStorage.setItem('users', JSON.stringify(users))
}

// event: utk submit
userForm.addEventListener('submit', function(event) {
    event.preventDefault(); // cegah page reload

    // ambil value dari form
    const name = document.getElementById('nameInput').value
    const password = document.getElementById('inputPass').value

    // buat object project
    const user = {
        id: userId, // auto-increment ID
        name, password
    };

    // tambah ke array users
    users.push(user)

    console.log("New user added: ",user);
    console.log("All user: ", users);

    // simpan ke local storage
    submitUser();

    // render user list
    renderUsers();

    // reset form
    userForm.reset()
    
}) 

// FUNCTION: Render User ke HTML
function renderUsers() {
    userList.innerHTML = ''// clear existing content

    // loop semua projects
    for (let i = 0; i < users.length; i++) {
        const list = users[i];

        // buat HTML utk setiap users
        userList.innerHTML += `
            <div class="card">
                <h4>${list.name}</h4>
                <a href="detail-user.html?id=${list.id}">Detail</a>
            </div>
        `
        
    }
}

// PENTING: render saat halaman dibuka
renderUsers();


// function getData(e){
//     e.preventDefault()

//     let name = document.getElementById("nameInput").value
//     let password = document.getElementById("inputPass").value

//     console.log("Halo nama saya " + name + " password saya adalah " +password); //concat
//     console.log(`Halo nama saya ${name} dan password saya adalah ${password}`); //string

//     alert("Data berhasil diterima")
//     changeElement()

// }

// function changeElement(){
//     document.getElementById("header").innerHTML = `
//     <div>
//     <h1>Change Element</h1>
//     <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tristique purus orci libero egestas ut.</p>
//     </div>
//     `
// }