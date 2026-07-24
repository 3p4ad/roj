/* ==========================
   Loader
========================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1800);

});


/* ==========================
   Mobile Menu
========================== */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


/* ==========================
   Language
========================== */
/* ==========================
   Language
========================== */

const languageDesktop = document.getElementById("languageDesktop");
const languageMobile = document.getElementById("languageMobile");

function changeLanguage(lang){

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";

    document.querySelectorAll("[data-ckb]").forEach(item=>{
        item.textContent = item.dataset[lang];
    });

    document.querySelectorAll("[data-placeholder-ckb]").forEach(item=>{
        item.placeholder =
            item.dataset["placeholder" + lang.charAt(0).toUpperCase() + lang.slice(1)];
    });

    if(languageDesktop) languageDesktop.value = lang;
    if(languageMobile) languageMobile.value = lang;

}

if(languageDesktop){

    languageDesktop.addEventListener("change", e=>{
        changeLanguage(e.target.value);
    });

}

if(languageMobile){

    languageMobile.addEventListener("change", e=>{
        changeLanguage(e.target.value);
    });

}

/* ==========================
   Counter
========================== */

const counters = document.querySelectorAll(".count");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = +counter.dataset.target;

        let count = 0;

        const speed = target / 120;

        const update = () => {

            count += speed;

            if (count < target) {

                counter.textContent = Math.floor(count);

                requestAnimationFrame(update);

            } else {

                counter.textContent = target;

            }

        };

        update();

        counterObserver.unobserve(counter);

    });

});

counters.forEach(counter => counterObserver.observe(counter));

/* ==========================
   Gallery Slider
========================== */

const galleryTrack = document.querySelector(".gallery-track");
const nextBtn = document.querySelector(".gallery-btn.next");
const prevBtn = document.querySelector(".gallery-btn.prev");

if (galleryTrack && nextBtn && prevBtn) {

    const scrollAmount = () => galleryTrack.clientWidth;

    nextBtn.addEventListener("click", () => {
        galleryTrack.scrollBy({
            left: scrollAmount(),
            behavior: "smooth"
        });
    });

    prevBtn.addEventListener("click", () => {
        galleryTrack.scrollBy({
            left: -scrollAmount(),
            behavior: "smooth"
        });
    });

}


/* ==========================
   FAQ
========================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const icon = question.querySelector("i");

    question.addEventListener("click", () => {

        const opened = item.classList.contains("active");

        faqItems.forEach(faq => {

            faq.classList.remove("active");

            faq.querySelector(".faq-answer").style.maxHeight = null;

            faq.querySelector("i").classList.remove("fa-minus");
            faq.querySelector("i").classList.add("fa-plus");

        });

        if (!opened) {

            item.classList.add("active");

            answer.style.maxHeight = answer.scrollHeight + "px";

            icon.classList.remove("fa-plus");
            icon.classList.add("fa-minus");

        }

    });

});


/* ==========================
   Smooth Scroll
========================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", e => {

        const target = document.querySelector(link.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
            behavior: "smooth"
        });

        navMenu.classList.remove("active");

    });

});

/* ==========================
   Booking Form → WhatsApp
========================== */

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const date = document.getElementById("date").value;
    const eventType = document.getElementById("event").value;
    const guests = document.getElementById("guests").value;
    const message = document.getElementById("message").value;

    const text =`
💍 ROJ Wedding Hall

👤 Name: ${name}

📞 Phone: ${phone}

📅 Date: ${date}

🎉 Event: ${eventType}

👥 Guests: ${guests}

📝 Notes:
${message}`;

    window.open(
        `https://wa.me/9647830929916?text=${encodeURIComponent(text)}`,
        "_blank"
    );

});


/* ==========================
   Close Mobile Menu
========================== */

document.addEventListener("click", function (e) {

    if (
        !navMenu.contains(e.target) &&
        !menuBtn.contains(e.target)
    ) {

        navMenu.classList.remove("active");

    }

});


/* ==========================
   Active Menu On Scroll
========================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;
        const height = section.offsetHeight;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================
   End
========================== */