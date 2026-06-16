
// ================= DARK MODE TOGGLE =================
const darkModeBtn = document.getElementById("darkModeBtn");

if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const icon = darkModeBtn.querySelector("i");

        if (icon) {
            if (document.body.classList.contains("dark-mode")) {
                icon.classList.remove("fa-moon");
                icon.classList.add("fa-sun");
            } else {
                icon.classList.remove("fa-sun");
                icon.classList.add("fa-moon");
            }
        }
    });
}


// ================= SCROLL ANIMATION =================
const sections = document.querySelectorAll("section");

// initial animation setup
sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0px)";
        }
    });

});


// ================= COUNTER ANIMATION =================
const counters = document.querySelectorAll(".stat-box h2");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.innerText.replace("+", "");

        let count = +counter.getAttribute("data-count");

        if (isNaN(count)) {
            count = 0;
        }

        const increment = Math.ceil(target / 100);

        if (count < target) {

            counter.setAttribute("data-count", count + increment);

            counter.innerText = (count + increment) + "+";

            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target + "+";
        }
    };

    updateCounter();
});


// ================= NAVBAR SHADOW ON SCROLL =================
window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if (!header) return;

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "0 2px 15px rgba(0,0,0,0.08)";
    }
});