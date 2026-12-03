const gomb = document.getElementById('reggomb')
const emailEll = /^[^\s@]{3,}@[^\s@]{3,}\.+[^\s@]{2,}$/;
const userName = /^{8,20}$/
function ellenorzesEmail(){
    const email = document.getElementById('email').value
    if (emailEll.test(email)){
        document.getElementById("kiiras").textContent = "Hibás az email"
    }
    else{
        document.getElementById("kiiras").textContent = "Hibás az email"
    }
}


function ellenorzesUser(){
    const user = document.getElementById('username').value;
    if (userName.test(user)){
        document.getElementById("kiiras").textContent = "Hibás az email"
    }
    else {
        document.getElementById("kiiras").textContent = "Hibás az email"
    }
}
function ellenorzes(){
    ellenorzesEmail()
    ellenorzesUser()
}