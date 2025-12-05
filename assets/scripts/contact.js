const dataForm = document.getElementById('dataForm');
const dataGet = document.getElementById('datas');
let datas = []
let dataId = 1

// function sub

function createData() {
    let name = document.getElementById("nameInput").value;
    let email = document.getElementById("emailInput").value;
    let position = document.getElementById("position").value;

    if (name == "") {
        return alert("Tolong diisikan nama kamu");
    } else if (email == "") {
        return alert("Tolong diisikan email kamu");
    }

    const data = {
        id: dataId,
        name, email, position
    }
    console.log(data);
    datas.push(data)

    // let myEmail = "ilham@gmail.com";
    // let subject = "introduction";
    // let a = document.createElement("a");
    // a.href = `mailto:${myEmail}?subject=${subject}&body=halo bang`;
    // a.click();
}

function getData(){
    datas.innerHTML = ''
    for (let i=0; i < datas.length; i++){
        const p = datas [i]
        datas.innerHTML += `
        <div>
            <h3>${p.name}</h3>
            <p>${p.email}</p>         
            <p>${p.position}</p>
        </div>`
    }
    // datas.innerHTML = '';
    // for (let i = 0; i < datas.length; i++) {
    //     const p = datas[i];
    //     datas.innerHTML += `
    //     <div class="card">
    //         <h3>${p.name}</h3>
    //         <p>${p.email}</p>
    //         <p>${p.position}</p>
    //     </div>
    //     `;
    // }
}