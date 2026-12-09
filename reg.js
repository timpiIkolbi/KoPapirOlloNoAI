//Regisztrácó
const gomb = document.getElementById('reggomb')
const emailEll = /^[^\s@]{3,}@[^\s@]{3,}\.+[^\s@]{2,}$/;
const userName = /^.{8,20}$/
let regisztracioSikeres = false;

function ellenorzesEmail(){
    const email = document.getElementById('email').value.trim();

    if (emailEll.test(email)){
        return true;
    }
    else{
        document.getElementById("kiiras2").textContent = "Hibás az email!";
        return false;
    }
}
function ellenorzesUser(){
    const user = document.getElementById('username').value.trim();

    if (userName.test(user)){
        return true;
    }
    else {
        document.getElementById("kiiras").textContent = "A felhasználónév 8-20 karakter legyen!";
        return false;
    }
}
function ellenorzes(){
    const emailSikeres = ellenorzesEmail();
    const felhasznalonevSikeres = ellenorzesUser();
    regisztracioSikeres = emailSikeres && felhasznalonevSikeres;
    if (emailSikeres){
        document.getElementById("kiiras2").textContent = "";
    }
    if (felhasznalonevSikeres){
        document.getElementById("kiiras").textContent = "";
    }
    if (regisztracioSikeres){

        document.getElementById("kiiras").textContent = "Sikeres regisztráció!";
        document.getElementById("kiiras2").textContent = "";
        tombHozzaadas();

    }
}
function regisztracioValtozott(){
    regisztracioSikeres = false;
}
//Regisztáció eltárolása
let tomb = [];
function tombHozzaadas(){
    
    const felhasznev = document.getElementById('username').value.trim();
    const imel = document.getElementById('email').value.trim();
    if(tomb.some(x => x.email === imel) || tomb.some(x => x.felhasznalonev === felhasznev)){
        document.getElementById("kiiras").textContent = "ez az email és felhasználónév már használva van";
    }
    else{
        tomb.push({
        email : imel,
        felhasznalonev : felhasznev})
        nyeresszam : 0;
    }
  
}
//Jatek
let jatekospont = 0;
let geppont = 0;
let jatekVege = false;
const gepvalaszt = ["ko", "papir", "ollo"];
const gepkepek = {
    ko: "img/ko.png",
    papir: "img/papir.png",
    ollo: "img/ollo.png"
};


function vege(){
    if(jatekospont == 10){
        const felhasznalonev = document.getElementById("username").value.trim();
        document.getElementById("eredmeny").textContent = "Eredmény: " + (felhasznalonev) + " nyert!";
        jatekVege = true;
        tomb.nyeresszam++;
    } else if(geppont == 10){
        document.getElementById("eredmeny").textContent = "Eredmény: A gép nyert!";
        jatekVege = true;
    }
}
function jatek(jatekosValasztasa){
    if (!regisztracioSikeres) {
        return;
    }

    if (jatekVege) {
        return;
    }

    const geprandom = gepvalaszt[Math.floor(Math.random() * gepvalaszt.length)];
    document.getElementById("gepkep").src = gepkepek[geprandom];
    if (geprandom === jatekosValasztasa) {
        return;
    }
    if (
        (jatekosValasztasa === "ko" && geprandom === "ollo") ||
        (jatekosValasztasa === "papir" && geprandom === "ko") ||
        (jatekosValasztasa === "ollo" && geprandom === "papir"))
        {
        jatekospont++;
        document.getElementById("jatekospont").textContent = jatekospont;
    } else {
        geppont++;
        document.getElementById("geppont").textContent = geppont;
    }
    vege();
}

function ko(){
    jatek("ko");
}
function papir(){
    jatek("papir");
}
function ollo(){
    jatek("ollo");
}
function restart(){
    jatekospont = 0;
    geppont = 0;
    jatekVege = false;
    document.getElementById("jatekospont").textContent = "0";
    document.getElementById("geppont").textContent = "0";
    document.getElementById("gepkep").src = "img/ollo.png";
    document.getElementById("eredmeny").textContent = "Eredmény:";

}
