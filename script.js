/* ========================================= */
/* LOADER */
/* ========================================= */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);

    }, 800);

});

/* ========================================= */
/* SIDEBAR MOBILE */
/* ========================================= */

const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const overlay = document.getElementById("overlay");

menuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("active");

    overlay.classList.toggle("active");

});

overlay.addEventListener("click", () => {

    sidebar.classList.remove("active");

    overlay.classList.remove("active");

});

/* ========================================= */
/* AUTO CLOSE SIDEBAR MOBILE */
/* ========================================= */

document.querySelectorAll(".sidebar a").forEach(link => {

    link.addEventListener("click", () => {

        if(window.innerWidth <= 992){

            sidebar.classList.remove("active");

            overlay.classList.remove("active");

        }

    });

});

/* ========================================= */
/* REALTIME CLOCK */
/* ========================================= */

const liveClock = document.getElementById("liveClock");
const liveDay = document.getElementById("liveDay");
const liveDate = document.getElementById("liveDate");
const liveYear = document.getElementById("liveYear");

const hariIndonesia = [
    "Minggu",
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat",
    "Sabtu"
];

function updateDateTime(){

    const now = new Date();

    let jam = now.getHours().toString().padStart(2,"0");
    let menit = now.getMinutes().toString().padStart(2,"0");
    let detik = now.getSeconds().toString().padStart(2,"0");

    liveClock.textContent =
        `${jam}:${menit}:${detik}`;

    liveDay.textContent =
        hariIndonesia[now.getDay()];

    liveDate.textContent =
        now.getDate();

    liveYear.textContent =
        now.getFullYear();

}

updateDateTime();

setInterval(updateDateTime,1000);

/* ========================================= */
/* DAILY QUOTES */
/* ========================================= */

const quotes = [

    "Konsistensi mengalahkan motivasi.",

    "Belajar sedikit setiap hari lebih baik daripada banyak tapi jarang.",

    "Kesuksesan adalah akumulasi dari usaha kecil yang dilakukan berulang.",

    "Disiplin adalah jembatan antara tujuan dan pencapaian.",

    "Jangan fokus pada hasil, fokuslah pada proses.",

    "Hari ini belajar, besok memimpin.",

    "Versi terbaik dirimu dibangun setiap hari.",

    "Kemajuan kecil tetaplah kemajuan.",

    "Tidak perlu sempurna, cukup terus bergerak.",

    "Belajar adalah investasi yang tidak pernah rugi."

];

const dailyQuote =
document.getElementById("dailyQuote");

function randomQuote(){

    const randomIndex =
    Math.floor(
        Math.random() * quotes.length
    );

    dailyQuote.textContent =
    quotes[randomIndex];

}

randomQuote();

/* ========================================= */
/* SMOOTH ACTIVE NAVIGATION */
/* ========================================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".sidebar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            === `#${current}`
        ){

            link.classList.add("active");

        }

    });

});

/* ========================================= */
/* SCROLL REVEAL */
/* ========================================= */

const cards = document.querySelectorAll(
`
.info-card,
.streak-card,
.goal-card,
.tracker-box,
.pomodoro-card,
.notes-card,
.whiteboard-card,
.spotify-card,
.calculator-card,
.quote-card
`
);

const observer =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform =
            "translateY(0px)";

        }

    });

},{
    threshold:0.15
});

cards.forEach(card=>{

    card.style.opacity = "0";

    card.style.transform =
    "translateY(30px)";

    card.style.transition =
    ".5s ease";

    observer.observe(card);

});

/* ========================================= */
/* WINDOW RESIZE FIX */
/* ========================================= */

window.addEventListener("resize", () => {

    if(window.innerWidth > 992){

        sidebar.classList.remove("active");

        overlay.classList.remove("active");

    }

});

/* ========================================= */
/* SAVE LAST VISIT */
/* ========================================= */

localStorage.setItem(
    "lastVisit",
    new Date().toISOString()
);

/* ========================================= */
/* GREETING SYSTEM */
/* ========================================= */

const welcomeTitle =
document.querySelector(".welcome-card h1");

function updateGreeting(){

    const hour =
    new Date().getHours();

    let greeting = "";

    if(hour >= 5 && hour < 12){

        greeting =
        "Selamat Pagi ☀️";

    }

    else if(hour >= 12 && hour < 15){

        greeting =
        "Selamat Siang 🌤️";

    }

    else if(hour >= 15 && hour < 18){

        greeting =
        "Selamat Sore 🌥️";

    }

    else{

        greeting =
        "Selamat Malam 🌙";

    }

    welcomeTitle.textContent =
    greeting;

}

updateGreeting();

/* ========================================= */
/* GOAL STORAGE */
/* ========================================= */

const dailyGoal =
document.getElementById("dailyGoal");

const saveGoal =
document.getElementById("saveGoal");

dailyGoal.value =
localStorage.getItem("dailyGoal") || "";

saveGoal.addEventListener("click",()=>{

    localStorage.setItem(
        "dailyGoal",
        dailyGoal.value
    );

    alert("Target berhasil disimpan!");

});

/* ========================================= */
/* KEYBOARD SHORTCUT */
/* ========================================= */

document.addEventListener("keydown",(e)=>{

    if(e.ctrlKey && e.key === "/"){

        e.preventDefault();

        dailyGoal.focus();

    }

});

/* ========================================= */
/* APP READY */
/* ========================================= */

console.log(
"%cStudyFlow Ready 🚀",
"color:#2563eb;font-size:18px;font-weight:bold;"
);

function showToast(message){

    const toast =
    document.getElementById(
    "toast"
    );

    toast.textContent =
    message;

    toast.classList.add(
    "show"
    );

    setTimeout(()=>{

        toast.classList.remove(
        "show"
        );

    },3000);

}

const focusBtn =
document.getElementById(
"focusMode"
);

if(focusBtn){

    focusBtn.addEventListener(
    "click",()=>{

        document.body.classList
        .toggle(
        "focus-mode"
        );

    });

}