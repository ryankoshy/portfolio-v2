"use client";

import "./hero-styles.css";
import { marqueeImages } from "../../constants/images";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(Flip);
gsap.registerPlugin(SplitText);

export const Hero = () => {

    useGSAP(() => {

        const setupTextSplitting = () => {
            const textElements = document.querySelectorAll(".hero-h1, .hero-h2, .hero-paragraph, .hero-anchor");

            textElements.forEach((element) => {
                SplitText.create(element, {
                    type: "lines",
                    linesClass: "line",
                });

                const lines = element.querySelectorAll(".line");

                lines.forEach((line) => {
                    const textContent = line.textContent;
                    line.innerHTML = `<span>${textContent}</span>`;
                });
            });
        };

        const createCounterDigits = () => {
            const counter1 = document.querySelector(".counter-1");
            const num0 = document.createElement("div");
            num0.className = "num";
            num0.textContent = "0";
            counter1!.appendChild(num0);

            const num1 = document.createElement("div");
            num1.className = "num num1offset1";
            num1.textContent = "1";
            counter1!.appendChild(num1);

            const counter2 = document.querySelector(".counter-2");
            for (let i = 0; i <= 10; i++) {
                const numDiv = document.createElement("div");
                numDiv.className = i === 1 ? "num num1offset2" : "num";
                numDiv.textContent = i === 10 ? "0" : i.toString();
                counter2!.appendChild(numDiv);
            }

            const counter3 = document.querySelector(".counter-3");
            for (let i = 0; i < 30; i++) {
                const numDiv = document.createElement("div");
                numDiv.className = "num";
                numDiv.textContent = (i % 10).toString();
                counter3!.appendChild(numDiv);
            }

            const finalNum = document.createElement("div");
            finalNum.className = "num";
            finalNum.textContent = "0";
            counter3!.appendChild(finalNum);
        };

        const animateCounter = (counter: HTMLElement, duration: number, delay = 0) => {
            const numHeight = counter.querySelector(".num")!.clientHeight;
            const totalDistance = (counter.querySelectorAll(".num").length - 1) * numHeight;

            gsap.to(counter, {
                y: -totalDistance,
                duration: duration,
                delay: delay,
                ease: "power2.inOut",
            });
        };

        function animateImages() {
            const images = document.querySelectorAll(".image");

            images.forEach((img) => {
                img.classList.remove("animate-out");
            });

            const state = Flip.getState(images);

            images.forEach((img) => img.classList.add("animate-out"));

            const mainTimeline = gsap.timeline();

            mainTimeline.add(
                Flip.from(state, {
                    duration: 1,
                    stagger: 0.1,
                    ease: "power3.inOut",
                })
            );

            images.forEach((img, index) => {
                const scaleTimeline = gsap.timeline();

                scaleTimeline.to(img, {
                    scale: 2.5,
                    duration: 0.45,
                    ease: "power3.in",
                }, 
                0.025
                ).to(img, {
                    scale: 1,
                    duration: 0.45,
                    ease: "power3.out"
                }, 0.5
                );

                mainTimeline.add(scaleTimeline, index * 0.1);
            });

            return mainTimeline;
        }

        setupTextSplitting();
        createCounterDigits();

        animateCounter(document.querySelector(".counter-3")!, 2.5);
        animateCounter(document.querySelector(".counter-2")!, 3);
        animateCounter(document.querySelector(".counter-1")!, 2, 1.5);

        const tl = gsap.timeline();
        gsap.set(".hero-images", { scale: 0 });

        tl.to(".hero-bg", {
            scaleY: "100%",
            duration: 3,
            ease: "power2.inOut",
            delay: 0.25,
        });

        tl.to(".hero-images", {
            scale: 1,
            duration: 1,
            stagger: 0.125,
            ease: "power3.out",
        }, 
            "<"
        );

        tl.to(".counter", {
            opacity: 0,
            duration: 0.3,
            ease: "power3.out",
            delay: 0.3,
            onStart: () => {
                animateImages();
            },
        });

        tl.to(".sidebar .divider", {
            scaleY: "100%",
            duration: 1,
            ease: "power3.inOut",
            delay: 1.25,
        });

        tl.to(["nav .divider", ".site-info .divider"], {
            scaleX: "100%",
            duration: 1,
            stagger: 0.5,
            ease: "power3.inOut",
        }, 
            "<"
        );

        tl.to(".logo", {
            scale: 1,
            duration: 1,
            ease: "power4.inOut",
        }, 
            "<"
        );

        tl.to([".logo-name .hero-anchor span", ".links .hero-anchor span, .links .hero-paragraph span", ".cta .hero-anchor span"], {
            y: "0%",
            duration: 1,
            stagger: 0.1,
            ease: "power4.out",
            delay: 0.5,
        }, 
            "<"
        );

        tl.to([".header span", ".site-info span", ".hero-footer span"], {
            y: "0%",
            duration: 1,
            stagger: 0.1,
            ease: "power4.out",
        }, 
            "<"
        );
    });

    return (
        <section className="hero">
            <div className="hero-bg"></div>

            <div className="counter">
                <div className="counter-1 digit"></div>
                <div className="counter-2 digit"></div>
                <div className="counter-3 digit"></div>
            </div>

            <div className="images-container">
                {marqueeImages.map((_, index) => {
                    return (
                        <div className="image" key={index}>
                            <img src={marqueeImages[index].image} alt={marqueeImages[index].alt} className="hero-images rounded-xl lg:rounded-4xl" />
                        </div>
                    )
                })}
            </div>

            <nav>
                <div className="logo-name">
                    <a href="#" className="hero-anchor">Ryan Koshy</a>
                </div>

                <div className="nav-items">
                    <div className="links">
                        <a href="#" className="hero-anchor">About</a>
                        <p className="hero-paragraph">/</p>
                        <a href="#" className="hero-anchor">Work</a>
                    </div>

                    <div className="cta">
                        <a href="#" className="hero-anchor">Contact Me</a>
                    </div>
                </div>

                <div className="divider"></div>
            </nav>

            <div className="sidebar">
                <div className="logo">
                    <img src="/logo.png" alt="" />
                </div>

                <div className="divider"></div>
            </div>

            <div className="header">
                <h1 className="hero-h1">Delivering delight and diligence, since 2001.</h1>
            </div>

            <div className="site-info">
                <h2 className="hero-h2">Software Engineer</h2>

                <div className="divider"></div>

                <div className="site-info-copy">
                    <p className="hero-paragraph">Currently building @ Solute</p>
                    <p className="hero-paragraph opacity-60">Seattle, Washington</p>
                </div>
            </div>

            <div className="hero-footer">
                <h2 className="hero-h2">Scroll for more</h2>
            </div>
        </section>
    )
}