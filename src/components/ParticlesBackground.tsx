"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

export default function ParticlesBackground() {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const options: ISourceOptions = useMemo(
        () => ({
            background: {
                color: {
                    value: "transparent",
                },
            },
            fpsLimit: 120,
            interactivity: {
                events: {
                    onHover: {
                        enable: true,
                        mode: ["grab", "bubble"],
                    },
                    onClick: {
                        enable: true,
                        mode: "repulse",
                    },
                },
                modes: {
                    grab: {
                        distance: 180,
                        links: {
                            opacity: 0.6,
                            color: "#00ffff",
                        },
                    },
                    bubble: {
                        distance: 150,
                        size: 8,
                        duration: 0.4,
                        opacity: 1,
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4,
                    },
                },
            },
            particles: {
                color: {
                    value: ["#00ffff", "#ff00ff", "#00ff88", "#8888ff", "#ffffff"],
                },
                links: {
                    color: {
                        value: ["#00ffff", "#ff00ff", "#00ff88"],
                    },
                    distance: 120,
                    enable: true,
                    opacity: 0.25,
                    width: 1,
                    triangles: {
                        enable: true,
                        opacity: 0.05,
                    },
                },
                move: {
                    direction: "none",
                    enable: true,
                    outModes: {
                        default: "bounce",
                    },
                    random: true,
                    speed: { min: 0.5, max: 2 },
                    straight: false,
                    attract: {
                        enable: true,
                        rotateX: 600,
                        rotateY: 1200,
                    },
                    vibrate: true,
                },
                number: {
                    density: {
                        enable: true,
                        area: 500,
                    },
                    value: 100,
                },
                opacity: {
                    value: { min: 0.3, max: 1 },
                    animation: {
                        enable: true,
                        speed: 2,
                        minimumValue: 0.2,
                        sync: false,
                    },
                },
                shape: {
                    type: "circle",
                },
                size: {
                    value: { min: 1, max: 5 },
                    animation: {
                        enable: true,
                        speed: 3,
                        minimumValue: 1,
                        sync: false,
                    },
                },
                twinkle: {
                    particles: {
                        enable: true,
                        frequency: 0.05,
                        opacity: 1,
                        color: {
                            value: ["#ffffff", "#00ffff", "#ff00ff"],
                        },
                    },
                    lines: {
                        enable: true,
                        frequency: 0.005,
                        opacity: 0.5,
                        color: {
                            value: "#00ffff",
                        },
                    },
                },
                shadow: {
                    enable: true,
                    blur: 5,
                    color: {
                        value: "#00ffff",
                    },
                },
            },
            detectRetina: true,
        }),
        []
    );

    if (!init) {
        return null;
    }

    return (
        <Particles
            id="tsparticles"
            options={options}
            className="absolute inset-0 z-0"
        />
    );
}
