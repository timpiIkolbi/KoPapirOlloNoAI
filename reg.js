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
const geprandom = gepvalaszt[Math.floor(Math.random() * gepvalaszt.length)];

function vege(){
    if(jatekospont==10){
        document.getElementById("eredmeny").textContent = "Eredmény: " + user
    }
}
function ko(){
    if(geprandom==papir){
        geppont++;
        document.getElementById("geppont").textContent = geppont;
    }
    if(geprandom==ollo){
        jatekospont++;
        document.getElementById("jatekospont").textContent = jatekospont;
    }
    else{

    }
}
function papir(){
    if(geprandom=ollo){
        jatekospont++;
        document.getElementById("jatekospont").textContent = jatekospont;
        document.getElementById("gepkep").src = "img/ollo.png"
    }
    if(geprandom=papir){
        geppont++;
        document.getElementById("geppont").textContent = geppont;
        document.getElementById("gepkep").src = "img/papir.png"
    }
    
    else{
         document.getElementById("gepkep").src = "img/ko.png"
    }
    
}
function ollo(){
    if(geprandom==ko){
        geppont++;
        document.getElementById("geppont").textContent = geppont;
    }
    if(geprandom==papir){
        jatekospont++;
        document.getElementById("jatekospont").textContent = jatekospont;
    }
    else{

    }
}

function restart(){
    jatekospont = 0;
    geppont = 0;
    document.getElementById("jatekospont").textContent = "2";
    document.getElementById("geppont").textContent = "8";

}
