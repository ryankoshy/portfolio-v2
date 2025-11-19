"use client"

import "./about-styles.css"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(Flip);
gsap.registerPlugin(ScrollTrigger);

export const About = () => {

    useGSAP(() => {

        const lightColor = getComputedStyle(document.documentElement).getPropertyValue("--background").trim();
        const darkColor = getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim();

        function interpolateColor(color1: string, color2: string, factor: number) {
            return gsap.utils.interpolate(color1, color2, factor);
        }


        let pinnedMarqueeImgClone = null;
        let isImgCloneActive = false;

        let flipAnimation = null;

        function createPinnedMarqueeImgClone() {
            if (isImgCloneActive) return;

            const originalMarqueeImg = document.querySelector(".marquee-img.pin img") as HTMLElement;
            const rect = originalMarqueeImg!.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            pinnedMarqueeImgClone = originalMarqueeImg!.cloneNode(true);

            gsap.set(pinnedMarqueeImgClone, {
                position: "fixed",
                left: centerX - originalMarqueeImg!.offsetWidth / 2 + "px",
                top: centerY - originalMarqueeImg!.offsetHeight / 2 + "px",
                width: originalMarqueeImg.offsetWidth + "px",
                height: originalMarqueeImg.offsetHeight + "px",
                transform: "rotate(-5deg)",
                transformOrigin: "center center",
                pointerEvents: "none",
                willChange: "transform",
                zIndex: 100,
            });

            document.body.appendChild(pinnedMarqueeImgClone);
            gsap.set(originalMarqueeImg, { opacity: 0});
            isImgCloneActive = true;
        }

        function removePinnedMarqueeImgClone() {
            if (!isImgCloneActive) return;

            if (pinnedMarqueeImgClone!) {
                pinnedMarqueeImgClone.remove();
                pinnedMarqueeImgClone = null;
            }

            const originalMarqueeImg = document.querySelector(".marquee-img.pin img") as HTMLElement;
            gsap.set(originalMarqueeImg, { opacity: 1});
            isImgCloneActive = false;
        }

        gsap.to(".marquee-images", {
            scrollTrigger: {
                trigger: ".marquee",
                start: "top bottom",
                end: "top top",
                scrub: true,
                onUpdate: (self) => {
                    const progress = self.progress;
                    const xPosition = -75 + progress * 25;
                    gsap.set(".marquee-images", {
                        x: `${xPosition}%`
                    });
                },
            },
        });

        ScrollTrigger.create({
            trigger: ".horizontal-scroll",
            start: "top top",
            end: () => `+=${window.innerHeight * 5}`,
            pin: true,
        });

        ScrollTrigger.create({
            trigger: ".marquee",
            start: "top top",
            onEnter: createPinnedMarqueeImgClone,
            onEnterBack: createPinnedMarqueeImgClone,
            onLeaveBack: removePinnedMarqueeImgClone,
        });

        ScrollTrigger.create({
            trigger: ".horizontal-scroll",
            start: "top 50%",
            end: () => `+=${window.innerHeight * 5.5}`,
            onEnter: () => {
                if (pinnedMarqueeImgClone! && isImgCloneActive && !flipAnimation!) {
                    const state = Flip.getState(pinnedMarqueeImgClone);

                    gsap.set(pinnedMarqueeImgClone, {
                        position: "fixed",
                        left: "0px",
                        top: "0px",
                        width: "100%",
                        height: "100svh",
                        transform: "rotate(0deg)",
                        transformOrigin: "center center",
                    });

                    flipAnimation = Flip.from(state, {
                        duration: 1,
                        ease: "none",
                        paused: true,
                    });
                }
            },
            onLeaveBack: () => {
                if (flipAnimation!) {
                    flipAnimation.kill();
                    flipAnimation = null;
                }

                gsap.set(".about-container", {
                    backgroundColor: lightColor,
                });

                gsap.set(".horizontal-scroll-wrapper", {
                    x: "0%",
                }); 
            },
        });

        ScrollTrigger.create({
            trigger: ".horizontal-scroll",
            start: "top 50%",
            end: () => `+=${window.innerHeight * 5.5}`,
            onUpdate: (self) => {
                const progress = self.progress;

                if (progress <= 0.05) {
                    const bgColorProgress = Math.min(progress / 0.05, 1);
                    const newBgColor = interpolateColor(
                        lightColor,
                        darkColor,
                        bgColorProgress
                    );

                    gsap.set(".about-container", {
                        backgroundColor: newBgColor,
                    });
                } else if (progress > 0.05) {
                    gsap.set(".about-container", {
                        backgroundColor: darkColor,
                    });
                }

                if (progress <= 0.2) {
                    const scaleProgress = progress / 0.2;
                    if (flipAnimation!) {
                        flipAnimation.progress(scaleProgress);
                    }
                }

                if (progress > 0.2 && progress <= 0.95) {
                    if (flipAnimation!) {
                        flipAnimation.progress(1);
                    }

                    const horizontalProgress = (progress - 0.2) / 0.75;

                    const wrapperTranslateX = -66.67 * horizontalProgress;
                    gsap.set(".horizontal-scroll-wrapper", {
                        x: `${wrapperTranslateX}%`,
                    });

                    const slideMovement = (66.67 / 100) * 3 * horizontalProgress;
                    const imageTranslateX = -slideMovement * 100;
                    gsap.set(pinnedMarqueeImgClone!, {
                        x: `${imageTranslateX}%`,
                    });
                } else if (progress > 0.95) {
                    if (flipAnimation!) {
                        flipAnimation.progress(1);
                    }

                    gsap.set(pinnedMarqueeImgClone!, {
                        x: "-200%",
                    });

                    gsap.set(".horizontal-scroll-wrapper", {
                        x: "-66.67%",
                    });
                }
            },
        });
    });

    return (
        <div className="about-container">
            <section className="about-hero">
                <h1 className="about-h1">
                    I'm a design engineer based in Seattle, Washington. I craft experiences, build interfaces, and animate interactions. I believe form and function are intertwined.
                </h1>
            </section>

            <section className="marquee">
                <div className="marquee-wrapper">
                    <div className="marquee-images">
                        {new Array(12).fill(0).map((_, index) => {
                            return (
                                <div className={`marquee-img${index === 6 ? ' pin' : ''}`} key={index}>
                                    <img src="/card-backing.png" alt="playing card backface" className="marquee-image-elements rounded-xl lg:rounded-4xl" />
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section className="horizontal-scroll">
                <div className="horizontal-scroll-wrapper">
                    <div className="horizontal-slide horizontal-spacer"></div>
                    <div className="horizontal-slide">
                        <div className="col">
                            <h3 className="about-h3">
                                I studied Electrical Engineering at Cal Poly, San Luis Obispo - but I've been building things for well over a decade. Since graduating, I've taught myself to develop full-stack applications.
                            </h3>
                        </div>
                        <div className="col">
                            <img src="/card-backing.png" alt="playing card backface" className="slide-images rounded-xl lg:rounded-4xl" />
                        </div>
                    </div>
                    <div className="horizontal-slide">
                        <div className="col">
                            <h3 className="about-h3">
                                While I'm not at my desk, I enjoy working on my car, playing basketball, and lifting weights. I firmly believe that the best ideas come from latent thought.
                            </h3>
                        </div>
                        <div className="col">
                            <img src="/card-backing.png" alt="playing card backface" className="slide-images rounded-xl lg:rounded-4xl" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-outro">
                <h1 className="about-h1">
                    Enough about me - keep scrolling to see the good stuff, like what I can do and what I've built.
                </h1>
            </section>
        </div>
    )
}