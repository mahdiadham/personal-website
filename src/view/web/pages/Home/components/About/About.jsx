import { useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";

import { aboutMe } from "../../../../../../data/data.json";
import AboutUsImage from "../../../../../../../public/assets/images/elements/about-us-image.webp";

import "./style.css";

const About = () => {
    const imageRef = useRef(null);

    const handleMouseMove = (e) => {
        const element = imageRef.current;

        if (!element) return;

        const rect = element.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 20;
        const rotateX = (0.5 - y) * 20;

        gsap.to(element, {
            rotationX: rotateX,
            rotationY: rotateY,
            transformPerspective: 1000,
            duration: 0.4,
            ease: "power3.out",
        });
    };

    const handleMouseLeave = () => {
        gsap.to(imageRef.current, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.4)",
        });
    };

    return (
        <div className="lg:container max-md:container pt-30! xxs:pt-40 flex max-md:flex-col justify-between items-center gap-y-20" id="about">
            <div className="basis-1/2 max-lg:basis-2/3">
                <motion.h2
                    className="capitalize text-4xl text-white font-ubuntuBold mb-5"
                    initial={{ x: 250, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.3 }}
                >
                    {aboutMe?.title}
                </motion.h2>

                <motion.p
                    className="text-white text-justify capitalize text-base max-lg:text-sm leading-8"
                    initial={{ x: -200, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.3 }}
                >
                    {aboutMe?.description}
                </motion.p>

                <motion.div
                    className="flex justify-start items-baseline"
                    initial={{ y: 200, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0 }}
                >
                    <div className="flex justify-end items-center font-ubuntuBold gap-20 max-xs:gap-10! mt-7">
                        <div className="skills">
                            <span className="max-xs:text-4xl!">
                                +{aboutMe?.projects}
                            </span>

                            <span className="max-sm:text-sm max-xs:text-xs! text-center">
                                projects done :
                            </span>
                        </div>

                        <div className="skills">
                            <span className="max-xs:text-4xl!">
                                +{aboutMe?.yearsOfExperience}
                            </span>

                            <span className="max-sm:text-sm max-xs:text-xs! text-center">
                                years of experience :
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>

            <motion.div
                className="max-lg:basis-1/3"
                initial={{ x: 250, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
            >
                <div
                    className="tilt-wrapper"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                >
                    <img
                        ref={imageRef}
                        src={AboutUsImage}
                        alt="about-us-image"
                    />
                </div>
            </motion.div>
        </div>
    );
};

export default About;