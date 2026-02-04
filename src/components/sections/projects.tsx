"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  X,
  Code,
  Globe,
  Layers,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInViewAnimation } from "@/hooks/use-in-view-animation";

type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  telegramUsername?: string;
  details: string;
};

const projects: Project[] = [
  {
    id: "project-1",
    title: "MediaGrid",
    description:
      "A modern social media platform built with Next.js and Tailwind CSS.",
    image: "/mediagrid.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "Hugging Face"],
    liveUrl: "https://mediagrid.vercel.app",
    githubUrl: "https://github.com/mohith789p/mediagrid/tree/main/mediagrid",
    details:
      "This social media platform features a responsive design, user authentication, post creation, commenting, and liking. Users can also follow other users and view their feeds. The app uses Firebase for authentication, database, and storage.",
  },
  {
    id: "project-2",
    title: "Code Review",
    description:
      "An AI-powered code review tool that evaluates snippets and suggests improvements.",
    image: "/codereview.png",
    tags: [
      "Express js",
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Hugging Face",
    ],
    liveUrl: "https://code-review-one.vercel.app/",
    githubUrl: "https://github.com/mohith789p/Code-Assistant",
    details:
      "AI analyzes code for correctness, efficiency, and readability, provides improvement suggestions with justifications, and gives an overall rating.",
  },
  {
    id: "project-3",
    title: "Teacher Assistant",
    description:
      "An AI-powered teacher assistant that helps students with their queries and assignments.",
    image: "/teacherassistant.png",
    tags: [
      "Express js",
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Hugging Face",
    ],
    liveUrl: "https://teacher-assistant-one.vercel.app/",
    githubUrl: "https://github.com/mohith789p/Teacher-Assistant",
    details:
      "This teacher assistant features a responsive design, user authentication, and a chat interface. Users can ask questions and get instant responses. The app uses Next.js for the frontend, and Firebase for authentication and database.",
  },
  {
    id: "project-4",
    title: "Book Search",
    description:
      "A book search application with book details and recommendations.",
    image: "/booksearch.png",
    tags: ["HTML", "CSS", "EJS"],
    liveUrl: "https://book-search-puce.vercel.app/",
    githubUrl: "https://github.com/mohith789p/book-search",
    details:
      "This book search application allows users to search for books using the Open Library API. Users can view book details, including cover images, author, and publication year. The app also provides a recommendations section based on user search history.",
  },
  {
    id: "project-5",
    title: "Sky Watcher Bot",
    description: "A Telegram bot that provides real-time weather updates.",
    image: "/skywatcher.png",
    tags: ["Node.js", "Telegram API", "Open-Meteo API", "Firebase"],
    liveUrl: "https://weather-bot-q8fl.onrender.com",
    telegramUsername: "@wtrRepo_bot",
    githubUrl:
      "https://github.com/mohith789p/Telegram-Bot/tree/main/Weather%20Bot",
    details:
      "This Telegram bot fetches weather information for any city and delivers it directly in chat.",
  },
  {
    id: "project-6",
    title: "GenPic Bot",
    description: "A Telegram bot that generates pictures by user prompts.",
    image: "/genpic.png",
    tags: ["Node.js", "Telegram API", "Pollinations API", "Firebase"],
    liveUrl: "https://genpic-bot.onrender.com",
    telegramUsername: "@genpicgp_bot",
    githubUrl:
      "https://github.com/mohith789p/Telegram-Bot/tree/main/PicGeneration%20Bot",
    details: "This Telegram bot generates pictures based on user prompts.",
  },
  {
    id: "project-7",
    title: "Checklist Bot",
    description: "A Telegram bot that helps users manage checklists and tasks.",
    image: "/checklist.png",
    tags: ["Node.js", "Telegram API", "Firebase"],
    liveUrl: "https://checklist-bot-tpib.onrender.com",
    telegramUsername: "@prochecklist_bot",
    githubUrl:
      "https://github.com/mohith789p/Telegram-Bot/tree/main/Checklist%20Bot",
    details:
      "This Telegram bot allows users to create, update, and manage checklists directly within Telegram.",
  },
  {
    id: "project-8",
    title: "Track my Train Bot",
    description: "A Telegram bot that provides live train status updates.",
    image: "/trackmytrain.png",
    tags: ["Node.js", "Telegram API", "Indian Railway API"],
    liveUrl: "https://trainlivestatus-bot.onrender.com",
    telegramUsername: "@trackMyTrain_bot",
    githubUrl:
      "https://github.com/mohith789p/Telegram-Bot/tree/main/TrainStatus%20Bot",
    details:
      "This Telegram bot provides real-time train running status and updates.",
  },
  // {
  //   id: "project-9",
  //   title: "Edge-Deployed Driver Drowsiness Detection",
  //   description:
  //     "An end-to-end ML system that detects drowsiness in real-time. Built with a custom dataset, containerized using Docker, and deployed on an NVIDIA Jetson Nano for edge computing.",
  //   image: "/project-drowsiness.jpg",
  //   tags: [
  //     "Python",
  //     "PyTorch/TensorFlow",
  //     "OpenCV",
  //     "Docker",
  //     "NVIDIA Jetson",
  //     "Computer Vision",
  //   ],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   details:
  //     "This project involved the full machine learning pipeline: collecting and annotating a custom dataset of driver behavior, training a convolutional neural network (CNN) for eye-state classification, containerizing the inference model with Docker for consistency, and finally deploying it on a Jetson Nano. The system processes a live video feed to monitor eye aspect ratio and head pose, triggering an alert upon detecting signs of drowsiness.",
  // },
  // {
  //   id: "project-10",
  //   title: "Smart Surveillance & Auto-Data Collector",
  //   description:
  //     "An intelligent edge system that automatically captures and stores images upon human detection, designed for creating custom computer vision datasets.",
  //   image: "/project-dataset-collector.jpg",
  //   tags: [
  //     "Python",
  //     "OpenCV",
  //     "YOLO",
  //     "NVIDIA Jetson",
  //     "Edge AI",
  //     "Automation",
  //   ],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   details:
  //     "Deployed on a Jetson Nano, this system runs a lightweight YOLO model for real-time person detection. When a human is detected in the frame, the system automatically captures, timestamps, and saves the image to organized local storage. This automated pipeline significantly streamlines the process of building large, domain-specific datasets for training custom object detection models.",
  // },
  // {
  //   id: "project-11",
  //   title: "Gesture-Based Universal Media Controller",
  //   description:
  //     "A touch-free application that uses hand gestures to control media playback (play, pause, volume, seek) on a PC, powered by computer vision.",
  //   image: "/project-gesture-media.jpg",
  //   tags: [
  //     "Python",
  //     "MediaPipe",
  //     "OpenCV",
  //     "PyAutoGUI/pynput",
  //     "Computer Vision",
  //     "HCI",
  //   ],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   details:
  //     "This project leverages Google's MediaPipe for robust hand landmark detection. By tracking specific finger positions and gestures in real-time via webcam, the application maps them to virtual keyboard commands (space, arrow keys, volume controls), creating an intuitive and contactless interface for managing any media player.",
  // },
  // {
  //   id: "project-12",
  //   title: "Vision-to-Text: Automated Video Describer",
  //   description:
  //     "A pipeline that extracts frames from videos and generates descriptive captions using a state-of-the-art vision-language AI model.",
  //   image: "/project-video-describer.jpg",
  //   tags: [
  //     "Python",
  //     "Salesforce BLIP",
  //     "OpenCV",
  //     "Transformers",
  //     "NLP",
  //     "Computer Vision",
  //   ],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   details:
  //     "This tool processes video files by sampling frames at regular intervals using OpenCV. Each frame is then fed into the Salesforce BLIP (Bootstrapping Language-Image Pre-training) model, which generates a coherent and contextually relevant textual description. It demonstrates the practical integration of multimodal AI for automatic content annotation.",
  // },
  // {
  //   id: "project-13",
  //   title: "Automated Progress Tracking & Reminder System",
  //   description:
  //     "A no-code automation that enforces daily updates by sending personalized email reminders, syncing Google Sheets with Gmail.",
  //   image: "/project-progress-tracker.jpg",
  //   tags: [
  //     "Make.com",
  //     "Automation",
  //     "Google Sheets API",
  //     "Gmail API",
  //     "No-Code Workflow",
  //   ],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   details:
  //     "Built on Make.com (formerly Integromat), this scheduled automation monitors a shared Google Sheet every day at 9 PM. It identifies rows where the 'Daily Update' field is empty, dynamically fetches the corresponding team member's email, and triggers a personalized reminder email via Gmail, ensuring consistent reporting without manual intervention.",
  // },
  // {
  //   id: "project-14",
  //   title: "Gesture-Controlled Subway Surfers",
  //   description:
  //     "A fun and innovative project that allows users to play the popular mobile game 'Subway Surfers' on PC using only hand gestures.",
  //   image: "/project-subway-surfers.jpg",
  //   tags: [
  //     "Python",
  //     "MediaPipe",
  //     "OpenCV",
  //     "pynput",
  //     "Game Automation",
  //     "Computer Vision",
  //   ],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   details:
  //     "This system uses MediaPipe's pose estimation to track the user's hand movements via webcam. Specific gestures (like a swipe left/right or an upward jump) are translated into keyboard inputs (arrow keys, spacebar) using the pynput library, allowing for full control of the game character in a completely touch-free manner.",
  // },
  // {
  //   id: "project-15",
  //   title: "KhelMitra - Digital Sports Talent Platform",
  //   description:
  //     "A concept application designed to bridge the gap between aspiring athletes and scouts by providing a digital platform to showcase talent.",
  //   image: "/project-khelmitra.jpg",
  //   tags: ["Product Ideation", "UI/UX", "Problem Solving", "Sports Tech"],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   details:
  //     "KhelMitra was conceived to democratize talent discovery in sports. The platform would allow athletes to create digital profiles featuring video highlights, performance metrics, and achievements, enabling scouts to identify and evaluate potential talent remotely, thereby reducing dependency on physical trials and geographical barriers.",
  // },
  // {
  //   id: "project-16",
  //   title: "WhatsApp Automation Suite",
  //   description:
  //     "A set of Python tools for automating WhatsApp messaging, including bulk personalized dispatches and time-scheduled sends.",
  //   image: "/project-whatsapp-automation.jpg",
  //   tags: [
  //     "Python",
  //     "Selenium",
  //     "pywhatkit",
  //     "Web Automation",
  //     "Task Scheduling",
  //   ],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   details:
  //     "This suite comprises two tools: 1) A Selenium-based automation that can send personalized messages to a large list of contacts by controlling the WhatsApp Web interface. 2) A scheduler using pywhatkit to send single messages at pre-defined times. It explores different approaches to browser-based communication automation.",
  // },
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const { ref, controls } = useInViewAnimation({
    threshold: 0.2,
  });

  // track which project ids are currently being polled / waking
  const [wakingIds, setWakingIds] = useState<Record<string, boolean>>({});
  const setWaking = (id: string, val: boolean) =>
    setWakingIds((s) => ({ ...s, [id]: val }));

  // Try to detect if a project's liveUrl is a simple Render container returning
  // "Telegram Bot is running" and, if so, open the Telegram bot instead.
  const handleOpenLive = async (project?: Project | null) => {
    // Guard early for null/undefined
    if (!project || !project.liveUrl) return;

    const liveUrl = project.liveUrl;
    const telegramUsername = project.telegramUsername;
    const proxyUrl = `/api/proxy?url=${encodeURIComponent(liveUrl)}`;

    // mark as waking for UI
    setWaking(project.id, true);

    try {
      const maxMs = 30000; // maximum wait time
      const intervalMs = 2000; // poll interval
      const start = Date.now();

      while (Date.now() - start < maxMs) {
        const resp = await fetch(proxyUrl, { method: "GET" });
        if (resp.ok) {
          const text = await resp.text();
          if (
            telegramUsername &&
            typeof text === "string" &&
            text.includes("Telegram Bot is running")
          ) {
            const username = telegramUsername.startsWith("@")
              ? telegramUsername.slice(1)
              : telegramUsername;
            window.open(
              `https://t.me/${username}`,
              "_blank",
              "noopener,noreferrer",
            );
            setWaking(project.id, false);
            return;
          }
        }

        // wait before next poll
        await new Promise((r) => setTimeout(r, intervalMs));
      }
    } catch (e) {
      // If proxy fetch fails, fall back to opening the original URL below.
    }

    // Timeout or error -> open the render page so user can see boot progress
    setWaking(project.id, false);
    window.open(liveUrl, "_blank", "noopener,noreferrer");
  };

  const uniqueTags = [
    "All",
    ...Array.from(new Set(projects.flatMap((project) => project.tags))),
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(activeFilter));

  return (
    <section className="container mx-auto px-4 py-16" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={controls}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 md:mb-16"
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">
          My <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
          A selection of my recent work, personal projects, and client
          collaborations.
        </p>
      </motion.div>

      {/* Filter Buttons */}
      <motion.div
        className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12"
        initial={{ opacity: 0, y: 50 }}
        animate={controls}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {uniqueTags.map((tag, index) => (
          <motion.div
            key={tag}
            initial={{ opacity: 0, y: 50 }}
            animate={controls}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
          >
            <Button
              variant={activeFilter === tag ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(tag)}
              className="rounded-full"
            >
              {tag}
            </Button>
          </motion.div>
        ))}
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        initial={{ opacity: 0, y: 50 }}
        animate={controls}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            animate={controls}
            transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
            whileHover={{ y: -10 }}
            className="glass rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
          >
            <div className="relative h-40 md:h-48 w-full overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            <div className="p-4 md:p-6">
              <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">
                {project.title}
              </h3>

              <p className="text-muted-foreground text-sm md:text-base mb-3 md:mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={`${project.id}-${tag}`}
                    className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedProject(project)}
                >
                  View Details
                </Button>

                <div className="flex gap-2">
                  {project.githubUrl && (
                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                    >
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}

                  {project.liveUrl && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleOpenLive(project)}
                      aria-label={`Open ${project.title} live`}
                      disabled={!!wakingIds[project.id]}
                    >
                      {wakingIds[project.id] ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ExternalLink className="h-4 w-4" />
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 20 }}
              className="bg-card w-full max-w-3xl rounded-lg shadow-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 w-full">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 bg-background/50 backdrop-blur-sm rounded-full"
                  onClick={() => setSelectedProject(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">
                  {selectedProject.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={`modal-${selectedProject.id}-${tag}`}
                      className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-card-foreground mb-6">
                  {selectedProject.details}
                </p>

                <div className="flex flex-wrap gap-4">
                  {selectedProject.githubUrl && (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="gap-2"
                    >
                      <Link
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4" />
                        View Code
                      </Link>
                    </Button>
                  )}

                  {selectedProject.liveUrl && (
                    <Button
                      size="sm"
                      className="gap-2"
                      onClick={() => handleOpenLive(selectedProject)}
                      disabled={!!wakingIds[selectedProject.id]}
                    >
                      {wakingIds[selectedProject.id] ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Waking...
                        </>
                      ) : (
                        <>
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
