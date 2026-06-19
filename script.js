/* =========================
   LOADING SCREEN
========================= */

window.addEventListener("load", () => {

    const loader =
    document.getElementById("loader");

    if(loader){

        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }

});

/* =========================
   MOBILE MENU
========================= */

const hamburger =
document.querySelector(".hamburger");

const navMenu =
document.querySelector(".nav-menu");

if(hamburger){

    hamburger.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        if(navMenu.classList.contains("active")){

            hamburger.innerHTML =
            '<i class="fas fa-times"></i>';

        }else{

            hamburger.innerHTML =
            '<i class="fas fa-bars"></i>';

        }

    });

}

document
.querySelectorAll(".nav-menu a")
.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        if(hamburger){

            hamburger.innerHTML =
            '<i class="fas fa-bars"></i>';

        }

    });

});

/* =========================
   DARK MODE
========================= */

const darkBtn =
document.getElementById("darkModeBtn");

if(localStorage.getItem("darkMode") === "on"){

    document.body.classList.add("dark");

    if(darkBtn){

        darkBtn.innerHTML =
        '<i class="fas fa-sun"></i>';

    }

}

if(darkBtn){

    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        const isDark =
        document.body.classList.contains("dark");

        localStorage.setItem(
            "darkMode",
            isDark ? "on" : "off"
        );

        darkBtn.innerHTML = isDark
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';

    });

}

/* =========================
   COUNTER ANIMATION
========================= */

const counters =
document.querySelectorAll(".counter");

const startCounter = () => {

    counters.forEach(counter => {

        const target =
        +counter.getAttribute("data-target");

        let count = 0;

        const speed =
        target / 100;

        const update = () => {

            count += speed;

            if(count < target){

                counter.innerText =
                Math.ceil(count);

                requestAnimationFrame(update);

            }else{

                counter.innerText =
                target + "+";

            }

        };

        update();

    });

};

const counterSection =
document.querySelector(".counter-section");

if(counterSection){

    const observer =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                startCounter();

                observer.unobserve(entry.target);

            }

        });

    });

    observer.observe(counterSection);

}

/* =========================
   FAQ ACCORDION
========================= */

const faqItems =
document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const btn =
    item.querySelector(".faq-question");

    btn.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if(faq !== item){

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});

/* =========================
   TESTIMONIAL SLIDER
========================= */

const testimonials =
document.querySelectorAll(".testimonial-item");

let testimonialIndex = 0;

function showTestimonial(){

    testimonials.forEach(item => {

        item.classList.remove("active");

    });

    testimonials[testimonialIndex]
    .classList.add("active");

    testimonialIndex++;

    if(testimonialIndex >= testimonials.length){

        testimonialIndex = 0;

    }

}

if(testimonials.length > 0){

    showTestimonial();

    setInterval(showTestimonial, 4000);

}

/* =========================
   BACK TO TOP
========================= */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display =
        "block";

    }else{

        topBtn.style.display =
        "none";

    }

});

if(topBtn){

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

}

/* =========================
   SMOOTH SCROLL
========================= */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target =
        document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/* =========================
   NAVBAR HIDE ON SCROLL
========================= */

let lastScroll = 0;

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    const currentScroll =
    window.pageYOffset;

    if(currentScroll > lastScroll &&
       currentScroll > 100){

        navbar.style.transform =
        "translateY(-100%)";

    }else{

        navbar.style.transform =
        "translateY(0)";

    }

    lastScroll = currentScroll;

});

/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements =
document.querySelectorAll(

    ".service-card,\
    .portfolio-item,\
    .price-card,\
    .counter-box,\
    .testimonial-slider,\
    .faq-item,\
    .contact-box"

);

const revealObserver =
new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity =
            "1";

            entry.target.style.transform =
            "translateY(0)";

        }

    });

},
{
    threshold:0.1
}

);

revealElements.forEach(el => {

    el.style.opacity = "0";

    el.style.transform =
    "translateY(30px)";

    el.style.transition =
    ".7s ease";

    revealObserver.observe(el);

});

/* =========================
   PORTFOLIO FILTER
========================= */

const filterButtons =
document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

    });

});

/* =========================
   FLOATING WA EFFECT
========================= */

const waButton =
document.querySelector(".floating-wa");

if(waButton){

    setInterval(() => {

        waButton.style.transform =
        "scale(1.12)";

        setTimeout(() => {

            waButton.style.transform =
            "scale(1)";

        },300);

    },4000);

}

/* =========================
   CONSOLE CREDIT
========================= */

console.log(
" CREATE WEBSITE Premium Landing Page Loaded Successfully"
);