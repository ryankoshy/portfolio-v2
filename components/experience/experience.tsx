"use client"

import "./experience-styles.css"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

const slides = [
    {
        title: "Solute",
        subtitle: "Software Engineer",
        timeline: "January 2024 - Present",
        description: "Building a unified intelligence platform for businesses to enable their product teams to move at the speed of data.",
        image: "/coder.png",
    },
    {
        title: "CalPoly ISEC Project",
        subtitle: "Research Assistant",
        timeline: "September 2023 - December 2023",
        description: "Conducted research on power controller systems and delivered designs to optimize solar power delivery to resistive heating elements.",
        image: "/solar.png",
    },
    {
        title: "Stantec",
        subtitle: "Electrical Engineering Intern",
        timeline: "June 2023 - August 2023",
        description: "Collaborated with senior engineers on design and implementation of electrical and lighting plans for commercial building infrastructure projects.",
        image: "/processor.png",
    },
    {
        title: "VEX Robotics Competition",
        subtitle: "Robotics Engineer",
        timeline: "August 2021 - May 2023",
        description: "Designed and programmed autonomous robots, competing at the world championship level and winning multiple awards for innovation and performance.",
        image: "/robot.png",
    },
    {
        title: "MATE ROV Competition",
        subtitle: "Subsystem Team Lead",
        timeline: "January 2021 - June 2021",
        description: "Led the electrical systems team in building an underwater remotely operated vehicle, integrating sensors and control systems for deep-sea navigation.",
        image: "/wires.png",
    }
];

export const Experience = () => {

    useGSAP(() => {
        const pinDistance = window.innerHeight * slides.length;
        const progressBar = document.querySelector(".slider-progress") as HTMLElement;
        const sliderImages = document.querySelector(".slider-images") as HTMLElement;
        const sliderContent = document.querySelector(".slider-content") as HTMLElement;
        const sliderIndices = document.querySelector(".slider-indices") as HTMLElement;

        let activeSlide = 0;
        let currentSplits: SplitText[] = [];

        function createIndices() {
            sliderIndices.innerHTML = "";

            slides.forEach((_, index) => {
                const indexNum = (index + 1).toString().padStart(2, "0");
                const indicatorElement = document.createElement("p");
                indicatorElement.classList.add("experience-p");
                indicatorElement.dataset.index = index.toString();
                indicatorElement.innerHTML = `<span class="marker"></span><span class="index">${indexNum}</span>`;
                sliderIndices.appendChild(indicatorElement);

                if (index === 0) {
                    gsap.set(indicatorElement.querySelector(".index"), {
                        opacity: 1,
                    });
                    gsap.set(indicatorElement.querySelector(".marker"), {
                        scaleX: 1,
                    });
                } else {
                    gsap.set(indicatorElement.querySelector(".index"), {
                        opacity: 0.35,
                    });
                    gsap.set(indicatorElement.querySelector(".marker"), {
                        scaleX: 0,
                    });
                }
            });
        }

        function animateNewSlide(index: number) {
            const newSliderImage = document.createElement("img");
            newSliderImage.src = slides[index].image;
            newSliderImage.alt = `Slide ${index + 1}`;
            newSliderImage.className = "slider-image";

            gsap.set(newSliderImage, {
                opacity: 0,
                scale: 1.1,
            });

            sliderImages.appendChild(newSliderImage);

            gsap.to(newSliderImage, {
                opacity: 1,
                duration: 0.5,
                ease: "power2.out",
            });

            gsap.to(newSliderImage, {
                scale: 1,
                duration: 1,
                ease: "power2.out",
            });

            const allImages = sliderImages.querySelectorAll("img");
            if (allImages.length > 2) {
                const removeCount = allImages.length - 2;
                for (let i = 0; i < removeCount; i++) {
                    sliderImages.removeChild(allImages[i]);
                }
            }

            animateSlideContent(index);
            animateIndicators(index);
        }

        function animateIndicators(index: number) {
            const indicators = sliderIndices.querySelectorAll("p");

            indicators.forEach((indicator, i) => {
                const markerElement = indicator.querySelector(".marker");
                const indexElement = indicator.querySelector(".index");

                if (i === index) {
                    gsap.to(indexElement, {
                        opacity: 1,
                        duration: 0.3,
                        ease: "power2.out",
                    });

                    gsap.to(markerElement, {
                        scaleX: 1,
                        duration: 0.3,
                        ease: "power2.out",
                    });
                } else {
                    gsap.to(indexElement, {
                        opacity: 0.5,
                        duration: 0.3,
                        ease: "power2.out",
                    });

                    gsap.to(markerElement, {
                        scaleX: 0,
                        duration: 0.3,
                        ease: "power2.out",
                    });
                }
            });
        }

        function animateSlideContent(index: number) {
            currentSplits.forEach(split => split.revert());
            currentSplits = [];

            const slide = slides[index];
            
            sliderContent.innerHTML = `
                <div class="slider-title">
                    <h1 class="experience-h1">${slide.title}</h1>
                </div>
                <div class="slider-subtitle">
                    <h2 class="experience-h2">${slide.subtitle}</h2>
                </div>
                <div class="slider-timeline">
                    <p class="experience-p">${slide.timeline}</p>
                </div>
                <div class="slider-description">
                    <p class="experience-body">${slide.description}</p>
                </div>
            `;

            const elements = [
                { selector: ".slider-title h1", stagger: 0.1 },
                { selector: ".slider-subtitle h2", stagger: 0.08 },
                { selector: ".slider-timeline p", stagger: 0.05 },
                { selector: ".slider-description p", stagger: 0.05 }
            ];

            elements.forEach(({ selector, stagger }, i) => {
                const element = sliderContent.querySelector(selector);
                if (element) {
                    const split = new SplitText(element, {
                        type: "lines",
                        linesClass: "line",
                        mask: "lines",
                    });

                    currentSplits.push(split);

                    gsap.set(split.lines, {
                        yPercent: 100,
                        opacity: 0,
                    });

                    gsap.to(split.lines, {
                        yPercent: 0,
                        opacity: 1,
                        duration: 0.75,
                        stagger: stagger,
                        ease: "power3.out",
                        delay: i * 0.1,
                    });
                }
            });
        }

        createIndices();

        ScrollTrigger.create({
            trigger: ".slider",
            start: "top top",
            end: `+=${pinDistance}px`,
            scrub: 1,
            pin: true,
            pinSpacing: true,
            onUpdate: (self) => {
                gsap.set(progressBar, {
                    scaleY: self.progress,
                });

                const currentSlide = Math.floor(self.progress * slides.length);

                if (activeSlide !== currentSlide && currentSlide < slides.length) {
                    activeSlide = currentSlide;
                    animateNewSlide(activeSlide);
                }
            }
        });
    });

    return (
        <>
            <section className="experience-intro">
                <h1 className="experience-h1">
                    Scroll to explore where I've worked and what I've built.
                </h1>
            </section>

            <section className="slider">
                <div className="slider-images">
                    <img src={slides[0].image} alt={slides[0].title} className="slider-image" />
                </div>
                <div className="slider-content">
                    <div className="slider-title">
                        <h1 className="experience-h1">{slides[0].title}</h1>
                    </div>
                    <div className="slider-subtitle">
                        <h2 className="experience-h2">{slides[0].subtitle}</h2>
                    </div>
                    <div className="slider-timeline">
                        <p className="experience-p">{slides[0].timeline}</p>
                    </div>
                    <div className="slider-description">
                        <p className="experience-body">{slides[0].description}</p>
                    </div>
                </div>
                <div className="slider-indicator">
                    <div className="slider-indices">

                    </div>

                    <div className="slider-progress-bar">
                        <div className="slider-progress"></div>
                    </div>
                </div>
            </section>
        </>
        
    )
}