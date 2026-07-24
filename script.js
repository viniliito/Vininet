/*==========================================
    TOPTV - SCRIPT
==========================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================
      FAQ
    =========================*/

    const faqButtons = document.querySelectorAll(".faq-item button");

    faqButtons.forEach(button => {

        const content = button.nextElementSibling;

        content.style.maxHeight = "0px";
        content.style.overflow = "hidden";
        content.style.transition = ".4s";

        button.addEventListener("click", () => {

            const open = content.style.maxHeight !== "0px";

            document.querySelectorAll(".faq-item div").forEach(item => {

                item.style.maxHeight = "0px";

            });

            if (!open) {

                content.style.maxHeight =
                    content.scrollHeight + "px";

            }

        });

    });



    /*=========================
      HEADER SCROLL
    =========================*/

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {

            header.style.background = "#050505";
            header.style.boxShadow =
                "0 10px 25px rgba(0,0,0,.4)";

        } else {

            header.style.background =
                "rgba(0,0,0,.55)";
            header.style.boxShadow = "none";

        }

    });



    /*=========================
      REVEAL ANIMATION
    =========================*/

    const reveals = document.querySelectorAll(
        ".card,.plano,.grid-beneficios div,.hero-text,.hero-image,.faq-item"
    );

    reveals.forEach(el => {

        el.style.opacity = "0";
        el.style.transform = "translateY(60px)";
        el.style.transition = ".8s";

    });

    function revealElements() {

        reveals.forEach(el => {

            const top =
                el.getBoundingClientRect().top;

            if (top < window.innerHeight - 120) {

                el.style.opacity = "1";
                el.style.transform =
                    "translateY(0px)";

            }

        });

    }

    revealElements();

    window.addEventListener("scroll", revealElements);



    /*=========================
      BOTÃO TOPO
    =========================*/

    const topButton =
        document.createElement("button");

    topButton.innerHTML = "↑";

    topButton.id = "topButton";

    document.body.appendChild(topButton);

    topButton.style.position = "fixed";
    topButton.style.right = "30px";
    topButton.style.bottom = "30px";
    topButton.style.width = "55px";
    topButton.style.height = "55px";
    topButton.style.border = "none";
    topButton.style.borderRadius = "50%";
    topButton.style.cursor = "pointer";
    topButton.style.background = "#fdc200";
    topButton.style.color = "#000";
    topButton.style.fontSize = "24px";
    topButton.style.display = "none";
    topButton.style.zIndex = "999";

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topButton.style.display = "block";

        } else {

            topButton.style.display = "none";

        }

    });

    topButton.onclick = () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };



    /*=========================
      EFEITO DIGITAÇÃO
    =========================*/

    const title =
        document.querySelector(".hero h1");

    if (title) {

        const text = title.innerText;

        title.innerHTML = "";

        let i = 0;

        function typing() {

            if (i < text.length) {

                title.innerHTML += text.charAt(i);

                i++;

                setTimeout(typing, 35);

            }

        }

        typing();

    }



    /*=========================
      CONTADORES
    =========================*/

    const counters =
        document.querySelectorAll("[data-count]");

    counters.forEach(counter => {

        const target =
            Number(counter.dataset.count);

        let value = 0;

        const speed = target / 150;

        function update() {

            if (value < target) {

                value += speed;

                counter.innerHTML =
                    Math.floor(value);

                requestAnimationFrame(update);

            } else {

                counter.innerHTML = target;

            }

        }

        update();

    });



    /*=========================
      MENU ATIVO
    =========================*/

    const sections =
        document.querySelectorAll("section");

    const links =
        document.querySelectorAll("nav a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top =
                section.offsetTop - 120;

            if (pageYOffset >= top) {

                current = section.id;

            }

        });

        links.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + current
            ) {

                link.classList.add("active");

            }

        });

    });



    /*=========================
      PARALLAX HERO
    =========================*/

    const hero =
        document.querySelector(".hero-image img");

    window.addEventListener("scroll", () => {

        const scroll =
            window.pageYOffset;

        if (hero) {

            hero.style.transform =
                "translateY(" +
                scroll * 0.08 +
                "px)";

        }

    });



    /*=========================
      BOTÕES
    =========================*/

    document.querySelectorAll("a").forEach(btn => {

        btn.addEventListener("mouseenter", () => {

            btn.style.transition = ".3s";

            btn.style.transform = "scale(1.05)";

        });

        btn.addEventListener("mouseleave", () => {

            btn.style.transform = "scale(1)";

        });

    });



});