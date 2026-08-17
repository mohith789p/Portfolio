"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

export default function ParticlesBackground({
    highlightLinks = false,
    accentColor = "#00E5FF",
}: {
    highlightLinks?: boolean;
    accentColor?: string;
}) {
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
                        mode: highlightLinks ? ["connect", "grab", "bubble"] : ["grab", "bubble"],
                    },
                    onClick: {
                        enable: true,
                        mode: "repulse",
                    },
                },
                modes: {
                    grab: {
                        distance: highlightLinks ? 220 : 180,
                        links: {
                            opacity: highlightLinks ? 1 : 0.6,
                            color: highlightLinks ? accentColor : "#00ffff",
                        },
                    },
                    connect: {
                        distance: 180,
                        links: {
                            opacity: 1,
                            color: accentColor,
                            width: highlightLinks ? 2 : 1,
                        },
                        radius: highlightLinks ? 150 : 120,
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
                    value: [accentColor, "#ffffff", "#00ffff", "#ff00ff", "#8888ff"],
                },
                links: {
                    color: {
                        value: highlightLinks ? [accentColor, "#ffffff", "#dbeafe"] : ["#00ffff", "#7dd3fc", "#ff00ff"],
                    },
                    distance: highlightLinks ? 150 : 120,
                    enable: true,
                    opacity: highlightLinks ? 1 : 0.25,
                    width: highlightLinks ? 2 : 1,
                    triangles: {
                        enable: highlightLinks,
                        opacity: highlightLinks ? 0.12 : 0.05,
                    },
                },
                move: {
                    direction: "none",
                    enable: true,
                    outModes: {
                        default: "bounce",
                    },
                    random: true,
                    speed: highlightLinks ? { min: 1.5, max: 3.5 } : { min: 0.5, max: 2 },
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
                    value: highlightLinks ? 140 : 100,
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
                            value: ["#ffffff", accentColor, "#ff00ff"],
                        },
                    },
                    lines: {
                        enable: true,
                        frequency: 0.005,
                        opacity: highlightLinks ? 0.9 : 0.5,
                        color: {
                            value: highlightLinks ? accentColor : "#00ffff",
                        },
                    },
                },
                shadow: {
                    enable: true,
                    blur: 5,
                    color: {
                        value: accentColor,
                    },
                },
            },
            detectRetina: true,
        }),
        [accentColor, highlightLinks]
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
