const themeToggle =
document.getElementById("themeToggle");

const currentTheme =
localStorage.getItem("theme");

if(currentTheme === "dark"){

    document.body.classList.add("dark");

    themeToggle.innerHTML =
    '<i class="fa-solid fa-sun"></i>';

}

themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    const darkMode =
    document.body.classList.contains("dark");

    localStorage.setItem(
        "theme",
        darkMode ? "dark" : "light"
    );

    themeToggle.innerHTML =
    darkMode
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';

});