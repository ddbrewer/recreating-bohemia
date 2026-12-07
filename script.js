const button = document.getElementById("theme-toggle");

// Switch between light and dark mode
button.addEventListener("click", function(){
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode"))
        {button.textContent = "☀️";
            button.setAttribute("aria-label", "switch to light mode");}
    else
        {button.textContent = "🌙";
            button.setAttribute("aria-label", "switch to dark mode");}
});