console.log("carregou");

document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM pronto");

    const slides = document.querySelectorAll(".slide");
    console.log("Slides:", slides.length);

    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    let index = 0;

    function mostrarSlide(n) {
        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        slides[n].classList.add("active");
    }

    function proximoSlide() {
        index++;

        if (index >= slides.length) {
            index = 0;
        }

        mostrarSlide(index);
    }

    function slideAnterior() {
        index--;

        if (index < 0) {
            index = slides.length - 1;
        }

        mostrarSlide(index);
    }

    nextBtn.addEventListener("click", proximoSlide);
    prevBtn.addEventListener("click", slideAnterior);

    setInterval(proximoSlide, 4000);
});