
const titles = [
    "Software Developer",
    "Python Developer",
    "Application Developer",
    "Technology Enthusiast"
];"

let index = 0;

const heading = document.querySelector(".hero h2");

function changeTitle() {
    heading.style.opacity = 0;

    setTimeout(() => {
        index = (index + 1) % titles.length;
        heading.textContent = titles[index];
        heading.style.opacity = 1;
    }, 400);
}

heading.style.transition = "opacity 0.4s ease";

setInterval(changeTitle, 2500);
