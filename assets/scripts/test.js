function contact(){
    window.location.href = "contact.html"    
}

// ambil elemen
const userForm = document.getElementById('userForm')
const userList = document.getElementById('userList')

// state management
let users = [] // simpan data user
let userId = 1 // auto increment ID

// LOAD DATA DARI LOCAL STORAGE - GET

// HITUNG ID DARI YG DATA TERAKHIR



// function save data user
function submitUser(){
    localStorage.setItem('users', JSON.stringify(users))
}

// event: utk submit user
userForm.addEventListener('submit', function(event) {
    event.preventDefault(); // cegah page reload

    // ambil value dari form
    const name = document.getElementById("nameInput").value
    const password = document.getElementById("inputPass").value


    // buat object masuk ke users
    const user = {
        id: userId, 
        name, password
    }

    // tambah ke array users
    users.push(user)

    console.log("New User: ", user);
    console.log("All User: ", users);

    submitUser();

    // reset form
    userForm.reset();

    renderUsers();
    
})

// FUNCTION: Render User ke HTML
function renderUsers(){
    userList.innerHTML = '' // clear existing contec

    // loop semua users
    for (let i = 0; i < users.length; i++) {
        const list = users [i];
        
        // HTML utk setiap data user
        userList.innerHTML += `
                <div class="card">
                    <h4>${list.name}</h4>
                    <p>${list.password}</p>
                    <a href="detail-user.html?id=${list.id[9]}">Detail<a>
                </div>`
    }
}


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