import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const particlesInit = async (engine) => {
    await loadSlim(engine);
};

export default function NeuralNetwork() {
    const options = {
        fullScreen: {
            enable: false,
        },

        fpsLimit: 120,

        detectRetina: true,

        background: {
            color: "transparent",
        },

        particles: {
            number: {
                value: 250,

                density: {
                    enable: true,
                },
            },

            color: {
                value: "#ff00b6",
            },

            shape: {
                type: "circle",
            },

            opacity: {
                value: {
                    min: 0.3,
                    max: 0.9,
                },
            },

            size: {
                value: {
                    min: 1,
                    max: 4,
                },
            },

            links: {
                enable: true,
                distance: 170,
                color: "#ff00b6",
                opacity: 0.3,
                width: 1,
            },

            move: {
                enable: true,
                speed: 1,
                direction: "none",
                random: false,
                straight: false,

                outModes: {
                    default: "bounce",
                },
            },
        },

        interactivity: {
            detectsOn: "window",

            events: {
                onHover: {
                    enable: true,
                    mode: "repulse",
                },

                resize: {
                    enable: true,
                },
            },

            modes: {
                repulse: {
                    distance: 180,
                    duration: 0.4,
                    factor: 4,
                    speed: 1,
                },
            },
        },
    };

    return (
        <ParticlesProvider init={particlesInit}>
            <Particles
                id="neural-network"
                options={options}
                className="absolute inset-0 -z-10"
            />
        </ParticlesProvider>
    );
}