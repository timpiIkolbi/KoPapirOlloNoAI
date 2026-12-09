//Regisztrácó
const gomb = document.getElementById('reggomb')
const emailEll = /^[^\s@]{3,}@[^\s@]{3,}\.+[^\s@]{2,}$/;
const userName = /^\p{L}{8,20}$/u;
let regisztracioSikeres = false;
let aktivFelhasznalo = null;
let bejelentkezve = false;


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
        document.getElementById("kiiras").textContent = "A felhasználónév 8-20 betűből álljon, és csak betűket tartalmazzon!";
        return false;
    }
}
function regisztracio(){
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

        if (tombHozzaadas()) {
            document.getElementById("kiiras").textContent = "Sikeres regisztráció!";
            document.getElementById("kiiras2").textContent = "";
        } else {
            regisztracioSikeres = false;
        }
    }
}
function bejelentkezes(){
    const emailSikeres = ellenorzesEmail();
    const felhasznalonevSikeres = ellenorzesUser();
    if (!emailSikeres || !felhasznalonevSikeres) {
        return;
    }

    document.getElementById("kiiras").textContent = "";
    document.getElementById("kiiras2").textContent = "";
    const email = document.getElementById("email").value.trim();
    const felhasznalonev = document.getElementById("username").value.trim();
    const felhasznalo = tomb.find(adat =>
        adat.email === email && adat.felhasznalonev === felhasznalonev);

    if (felhasznalo) {
        aktivFelhasznalo = felhasznalo;
        bejelentkezve = true;
        document.getElementById("jatszhato").hidden = false;
        document.getElementById("regisztracio").hidden = true;
        document.getElementById("kiiras").textContent = "Sikeres bejelentkezés!";
        restart();
    } else {
        aktivFelhasznalo = null;
        bejelentkezve = false;
        document.getElementById("jatszhato").hidden = true;
        document.getElementById("regisztracio").hidden = false;
        document.getElementById("kiiras").textContent = "Nincs ilyen e-mail és felhasználónév páros. Előbb regisztrálj.";
    }
}
function logout(){
    aktivFelhasznalo = null;
    bejelentkezve = false;
    regisztracioSikeres = false;
    document.getElementById("jatszhato").hidden = true;
    document.getElementById("regisztracio").hidden = false;
    document.getElementById("username").value = "";
    document.getElementById("email").value = "";
    document.getElementById("kiiras").textContent = "";
    document.getElementById("kiiras2").textContent = "";
    restart();
}
function regisztracioValtozott(){
    regisztracioSikeres = false;
    aktivFelhasznalo = null;
    bejelentkezve = false;
    document.getElementById("jatszhato").hidden = true;
    document.getElementById("regisztracio").hidden = false;
}
//Regisztáció eltárolása
let tomb = [{
    email: "superadmin@admin.hu",
    felhasznalonev: "superadmin",
    nyeresszam: 0
}];
function tombHozzaadas(){
    
    const felhasznev = document.getElementById('username').value.trim();
    const imel = document.getElementById('email').value.trim();
    if(tomb.some(x => x.email === imel) || tomb.some(x => x.felhasznalonev === felhasznev)){
        document.getElementById("kiiras").textContent = "ez az email és felhasználónév már használva van";
        aktivFelhasznalo = null;
        return false;
    }
    else{
        const ujFelhasznalo = {
        email : imel,
        felhasznalonev : felhasznev,
        nyeresszam : 0};
        tomb.push(ujFelhasznalo);
        return true;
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
    if(jatekospont == 10 && aktivFelhasznalo){
        document.getElementById("eredmeny").textContent = "Eredmény: " + aktivFelhasznalo.felhasznalonev + " nyert!";
        jatekVege = true;
        aktivFelhasznalo.nyeresszam++;
    } else if(geppont == 10){
        document.getElementById("eredmeny").textContent = "Eredmény: A gép nyert!";
        jatekVege = true;
    }
}
function jatek(jatekosValasztasa){

    if (!bejelentkezve || !aktivFelhasznalo) {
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
