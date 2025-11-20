"use client"

import "./about-v2-styles.css";
import { marqueeImages } from "@/constants/images";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

export const AboutV2 = () => {

    useGSAP(() => {

        let targetVelocity = 0;

        const textBlocks = gsap.utils.toArray(".about-v2-copy-block p") as HTMLElement[];
        const splitInstances = textBlocks.map((block) => 
            SplitText.create(block, { type: "words", mask: "words"})
        );

        gsap.set(splitInstances[1].words, { yPercent: 100});
        gsap.set(splitInstances[2].words, { yPercent: 100});

        const overlapCount = 3;

        const getWordProgress = (phaseProgress: number, wordIndex: number, totalWords: number) => {
            const totalLength = 1 + overlapCount / totalWords;
            const scale = 1 / Math.min(totalLength, 1 + (totalWords - 1) / totalWords + overlapCount / totalWords);

            const startTime = (wordIndex / totalWords) * scale;
            const endTime = startTime + (overlapCount / totalWords) * scale;
            const duration = endTime - startTime;

            if (phaseProgress <= startTime) return 0;
            if (phaseProgress >= endTime) return 1;
            
            return (phaseProgress - startTime) / duration;
        };

        const animateBlock = (outBlock: SplitText, inBlock: SplitText, phaseProgress: number) => {
            outBlock.words.forEach((word, i) => {
                const progress = getWordProgress(phaseProgress, i, outBlock.words.length);
                gsap.set(word, { yPercent: progress * 100 });
            });

            inBlock.words.forEach((word, i) => {
                const progress = getWordProgress(phaseProgress, i, inBlock.words.length);
                gsap.set(word, { yPercent: 100 - progress * 100 });
            });
        };

        const indicator = document.querySelector(".scroll-indicator") as HTMLElement;

        const marqueeTrack = document.querySelector(".about-v2-marquee-track") as HTMLElement;
        const items = gsap.utils.toArray(".marquee-item") as HTMLElement[];
        items.forEach((item) => marqueeTrack.appendChild(item.cloneNode(true)));

        let marqueePosition = 0;
        let smoothVelocity = 0;

        gsap.ticker.add(() => {
            smoothVelocity += (targetVelocity - smoothVelocity) * 0.5;

            const baseSpeed = 0.45;
            const speed = baseSpeed + smoothVelocity * 9;

            marqueePosition -= speed;

            const trackWidth = marqueeTrack.scrollWidth / 2;
            if (marqueePosition <= -trackWidth) {
                marqueePosition = 0;
            }

            gsap.set(marqueeTrack, { x: marqueePosition });

            targetVelocity *= 0.9;
        });

        ScrollTrigger.create({
            trigger: ".about-v2-container",
            start: "top top",
            end: "bottom bottom",
            pin: ".about-v2-hero",
            pinSpacing: false,
            onUpdate: (self) => {
                const scrollProgress = self.progress;

                gsap.set(indicator, { "--progress": scrollProgress });

                if (scrollProgress <= 0.5) {
                    const phase1 = scrollProgress / 0.5;
                    animateBlock(splitInstances[0], splitInstances[1], phase1);
                } else {
                    const phase2 = (scrollProgress - 0.5) / 0.5;
                    gsap.set(splitInstances[0].words, { yPercent: 100 });
                    animateBlock(splitInstances[1], splitInstances[2], phase2);
                }
            }
        })
    });

    return (
        <div className="about-v2-container">
            <section className="about-v2-hero">
                <div className="about-v2-copy">
                    <div className="about-v2-copy-block">
                        <p className="about-v2-copy-text">
                            I'm a web developer with an engineering background and experience building full-stack applications.
                        </p>
                    </div>
                    <div className="about-v2-copy-block">
                        <p className="about-v2-copy-text">
                            I build creative front-end and full-scope websites, converse with users directly, and collaborate with designers to preserve design fidelity.
                        </p>
                    </div>
                    <div className="about-v2-copy-block">
                        <p className="about-v2-copy-text">
                            I'm based in Seattle, Washington - near the home of some of the largest organizations in tech.
                        </p>
                    </div>      
                </div>

                <div className="about-v2-marquee">
                    <div className="about-v2-marquee-track">
                        {marqueeImages.map((_, index) => {
                            return (
                                <div className="about-v2-marquee-item" key={index}>
                                    <img src={marqueeImages[index].image} alt={marqueeImages[index].alt} className="about-v2-marquee-image rounded-xl lg:rounded-4xl" />
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="scroll-indicator">
                </div>
            </section>
        </div>        
    )
}