const slider = document.querySelector(".hero")
const slides = document.querySelectorAll(".hero__slider")
const dotsContainer = document.querySelector(".slider__dots")

let slideIndex = 0
let changer

let sliderSpeed = 2300

slides.forEach(function (element, index) {
    dotsContainer.innerHTML += `
        <div class="slider__dot" data-index="${index}"></div>
        `
})

function showSlide(index) {
    let dots = document.querySelectorAll(".slider__dot")

    slides.forEach(function (slide, i) {
        slide.classList.remove("hero__slider--visible")
        dots[i].classList.remove("slider__dot--active")

        slides[index].classList.add("hero__slider--visible")
        dots[index].classList.add("slider__dot--active")
    })
}

function nextSlide() {
    slideIndex++
    if (slideIndex == slides.length) {
        slideIndex = 0
    }
    showSlide(slideIndex)
}

function changeByDot(event) {
    if (event.target != dotsContainer) {
        showSlide(event.target.dataset.index)
    }
}

dotsContainer.addEventListener("click", function (event) {
    changeByDot(event)
})

function changeAutomatic(timeout) {
    changer = setInterval(function () {
        nextSlide()
    }, timeout)
}

showSlide(slideIndex)
changeAutomatic(sliderSpeed)