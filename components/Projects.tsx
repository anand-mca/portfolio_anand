"use client";
import React from "react";
import { motion } from "framer-motion";
import { Card, CardTitle, CardDescription } from "./ui/card";
import { ExternalLink, Github } from "lucide-react";

export const Projects = () => {
  const projects = [
    {
      title: "Certificate Generation Using Blockchain",
      date: "February 2024",
      description:
        "A comprehensive web application that addresses challenges such as forgery, tampering, and counterfeiting of certificates in traditional systems. This blockchain-based solution ensures decentralization, immutability, and transparency.",
      features: [
        "Secure certificate storage on blockchain",
        "Cryptographic techniques for data integrity",
        "Decentralized verification system",
        "Tamper-proof certificate generation",
        "User-friendly interface for certificate management",
      ],
      techStack: [
        "HTML",
        "CSS",
        "JavaScript",
        "Django (Python)",
        "MySQL",
        "Visual Studio Code",
        "Blockchain",
      ],
      type: "Academic Project",
      gradient: "from-blue-500 to-purple-500",
    },
  ];

  return (
    <div className="w-full bg-white dark:bg-neutral-950 py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-neutral-700 dark:text-neutral-300 text-base md:text-lg max-w-2xl mb-16">
            Innovative solutions leveraging cutting-edge technologies to solve 
            real-world problems.
          </p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative group">
                {/* Gradient border effect */}
                <div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200`}
                />

                <Card className="relative">
                  {/* Project Type Badge */}
                  <div className="absolute top-6 right-6">
                    <span className="px-4 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold rounded-full">
                      {project.type}
                    </span>
                  </div>

                  <div className="space-y-6">
                    {/* Title and Date */}
                    <div>
                      <CardTitle className="text-2xl md:text-3xl mb-2">
                        {project.title}
                      </CardTitle>
                      <p className="text-neutral-500 dark:text-neutral-400 text-sm">
                        {project.date}
                      </p>
                    </div>

                    {/* Description */}
                    <CardDescription className="text-base leading-relaxed">
                      {project.description}
                    </CardDescription>

                    {/* Key Features */}
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-800 dark:text-neutral-200 mb-3">
                        Key Features
                      </h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-start gap-3 text-neutral-600 dark:text-neutral-400"
                          >
                            <span className="text-purple-500 mt-1">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-800 dark:text-neutral-200 mb-3">
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className={`px-4 py-2 bg-gradient-to-r ${project.gradient} text-white rounded-lg text-sm font-medium shadow-lg`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-2xl md:text-4xl font-bold text-black dark:text-white mb-8">
            Certifications
          </h3>
          <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-none">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                N
              </div>
              <div className="flex-1">
                <CardTitle className="mb-2">
                  The Joy of Computing using Python
                </CardTitle>
                <p className="text-neutral-600 dark:text-neutral-400 mb-2">
                  NPTEL - National Programme on Technology Enhanced Learning
                </p>
                <p className="text-sm text-neutral-500 dark:text-neutral-500">
                  January 2024 - May 2024
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
