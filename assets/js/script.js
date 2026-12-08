document.addEventListener("DOMContentLoaded", function() {

    window.addEventListener("scroll", () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById("progress-bar").style.width = scrolled + "%";
    });

    const bttButton = document.getElementById("backToTop");

    if (bttButton) {
        window.addEventListener("scroll", () => {
            if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
                bttButton.style.display = "inline-flex";
            } else {
                bttButton.style.display = "none";
            }
        });

        bttButton.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    const fadeElements = document.querySelectorAll(".fade-in");

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add("appear");
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });

    const statNumbers = document.querySelectorAll(".stat-number");
    const animateStats = (el) => {
        const target = parseInt(el.getAttribute("data-target"), 10);
        const suffix = el.getAttribute("data-suffix") || "";
        const duration = 1500;
        const startTime = performance.now();

        const updateCount = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.floor(easeOut * target);
            el.textContent = currentVal + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                el.textContent = target + suffix;
            }
        };

        requestAnimationFrame(updateCount);
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => statsObserver.observe(stat));

    const tiltCards = document.querySelectorAll(".portfolio-card");
    tiltCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            card.style.transition = "transform 0.1s ease-out, border-color 0.3s ease, box-shadow 0.3s ease";
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transition = "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)";
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
        });
    });

    const themeToggle = document.getElementById("themeToggle");
    const htmlElement = document.documentElement;

    if (themeToggle) {
        const themeIcon = themeToggle.querySelector("i");
        const savedTheme = localStorage.getItem("portfolio-theme");

        if (savedTheme === "light") {
            htmlElement.setAttribute("data-theme", "light");
            if (themeIcon) {
                themeIcon.classList.replace("fa-sun", "fa-moon");
            }
        }

        themeToggle.addEventListener("click", () => {
            const isLight = htmlElement.getAttribute("data-theme") === "light";
            if (isLight) {
                htmlElement.removeAttribute("data-theme");
                if (themeIcon) {
                    themeIcon.classList.replace("fa-moon", "fa-sun");
                }
                localStorage.setItem("portfolio-theme", "dark");
            } else {
                htmlElement.setAttribute("data-theme", "light");
                if (themeIcon) {
                    themeIcon.classList.replace("fa-sun", "fa-moon");
                }
                localStorage.setItem("portfolio-theme", "light");
            }
        });
    }

    const baSlider = document.getElementById("baSlider");
    const baBefore = document.getElementById("baBefore");
    const baHandle = document.getElementById("baHandle");

    if (baSlider && baBefore && baHandle) {
        let isDragging = false;

        const updateSlider = (clientX) => {
            const rect = baSlider.getBoundingClientRect();
            let offsetX = clientX - rect.left;
            if (offsetX < 0) offsetX = 0;
            if (offsetX > rect.width) offsetX = rect.width;
            const percentage = (offsetX / rect.width) * 100;
            baBefore.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
            baHandle.style.left = `${percentage}%`;
        };

        baSlider.addEventListener("mousedown", (e) => {
            isDragging = true;
            updateSlider(e.clientX);
        });

        window.addEventListener("mousemove", (e) => {
            if (!isDragging) return;
            updateSlider(e.clientX);
        });

        window.addEventListener("mouseup", () => {
            isDragging = false;
        });

        baSlider.addEventListener("touchstart", (e) => {
            isDragging = true;
            updateSlider(e.touches[0].clientX);
        }, { passive: true });

        window.addEventListener("touchmove", (e) => {
            if (!isDragging) return;
            updateSlider(e.touches[0].clientX);
        }, { passive: true });

        window.addEventListener("touchend", () => {
            isDragging = false;
        });
    }

    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    if (cursorDot && cursorOutline) {
        window.addEventListener("mousemove", (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 350, fill: "forwards" });
        });

        const hoverTargets = document.querySelectorAll("a, button, .portfolio-card, .ba-slider");
        hoverTargets.forEach(el => {
            el.addEventListener("mouseenter", () => cursorOutline.classList.add("cursor-hover"));
            el.addEventListener("mouseleave", () => cursorOutline.classList.remove("cursor-hover"));
        });
    }

    const magneticElements = document.querySelectorAll(".magnetic");
    magneticElements.forEach(btn => {
        btn.addEventListener("mousemove", (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "translate(0px, 0px)";
        });
    });

});