document.addEventListener("DOMContentLoaded", () => {
    // 1. ハンバーガー開閉
    const burger = document.querySelector(".burger");
    const nav = document.querySelector("nav");

    if (burger && nav) {
        burger.addEventListener("click", () => {
            const open = nav.classList.toggle("is-open");
            burger.classList.toggle("is-active", open);
            burger.setAttribute("aria-expanded", String(open));
        });

        nav.querySelectorAll("a").forEach((a) => {
            a.addEventListener("click", () => {
                nav.classList.remove("is-open");
                burger.classList.remove("is-active");
                burger.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 2. 多言語切替
    //#lang-jaのURLを日本語ページに変更
    document.getElementById('lang-ja').href = '日本語ページのURL';

    // #lang-enのURLを英語ページに変更
    document.getElementById('lang-en').href = '英語ページのURL';

    // #lang-zhのURLを中国語ページに変更
    document.getElementById('lang-zh').href = '中国語ページのURL';

    // 3. GSAP アニメーション
    if (typeof gsap !== "undefined") {
        gsap.from(".hero", {
            y: 20,
            opacity: 0,
            duration: 0.85,
            ease: "power2.out",
            clearProps: "transform,opacity"
        });

        if (typeof ScrollTrigger !== "undefined") {
            gsap.registerPlugin(ScrollTrigger);

            gsap.utils.toArray(".intro, .season-index, article").forEach((el) => {
                gsap.from(el, {
                    y: 26,
                    opacity: 0,
                    duration: 0.75,
                    ease: "power2.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 88%",
                        once: true
                    }
                });
            });
        }
    }
});