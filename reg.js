//Regisztrácó
const gomb = document.getElementById('reggomb')
const emailEll = /^[^\s@]{3,}@[^\s@]{3,}\.+[^\s@]{2,}$/;
const userName = /^.{8,20}$/
function ellenorzesEmail(){
    const email = document.getElementById('email').value;

    if (emailEll.test(email)){
        document.getElementById("kiiras2").textContent = "Hibás az email!";
    }
    else{
        document.getElementById("kiiras2").textContent = "Hibás az email!";
    }
}
function ellenorzesUser(){
    const user = document.getElementById('username').value;

    if (userName.test(user)){
        document.getElementById("kiiras").textContent = "Helyes felhasználónév!";
    }
    else {
        document.getElementById("kiiras").textContent = "A felhasználónév 8-20 karakter legyen!";
    }
}
function ellenorzes(){
    ellenorzesEmail()
    ellenorzesUser()
}
//Jatek
let jatekospont = 0;
let geppont = 0;
let gepvalaszt = [ko, papir, ollo]
let randomgep = gepvalaszt[Math.floor(Math.random() * gepvalaszt.length)];
console.log(randomgep)

function ko(){
    jatekospont++;
    document.getElementById("jatekospont").textContent = randomgep;
}
function papir()
{

}
function ollo(){
    
}
function restart(){
    jatekospont = 0;
    geppont = 0;
    document.getElementById("jatekospont").textContent = "2";
    document.getElementById("geppont").textContent = "8";

}
