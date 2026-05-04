



const slider = document.getElementById("slider");
const dots = document.querySelectorAll(".dot");

slider.addEventListener("scroll", () => {
    const width = slider.clientWidth;
    const index = Math.round(slider.scrollLeft / width);

    dots.forEach(dot => dot.classList.remove("active"));

    if (dots[index]) {
        dots[index].classList.add("active");
    }
});

