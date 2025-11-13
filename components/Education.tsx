"use client";
import React from "react";
import { Timeline } from "./ui/timeline";

export const Education = () => {
  const educationData = [
    {
      title: "2021 - 2024",
      content: (
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-2">
            Master of Computer Application
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-2">
            Rajiv Gandhi Institute of Technology, Kottayam
          </p>
          <p className="text-neutral-600 dark:text-neutral-400 mb-4">
            APJ Abdul Kalam Technical University
          </p>
          <div className="inline-block px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 font-semibold">
            CGPA: 7.36
          </div>
          <div className="mt-6 space-y-2">
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              ✓ Specialized in Web Development and Database Management
            </p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              ✓ Completed major project on Blockchain-based Certificate Generation
            </p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              ✓ Strong foundation in Software Engineering principles
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "2019 - 2021",
      content: (
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-2">
            BSc Computer Science
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-2">
            College of Applied Science, Vattamkulam
          </p>
          <p className="text-neutral-600 dark:text-neutral-400 mb-4">
            University of Calicut
          </p>
          <div className="inline-block px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold">
            CGPA: 7.625
          </div>
          <div className="mt-6 space-y-2">
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              ✓ Core subjects in Data Structures, Algorithms, and Programming
            </p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              ✓ Developed strong analytical and problem-solving skills
            </p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              ✓ Participated in various coding competitions and workshops
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "2019",
      content: (
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-2">
            Higher Secondary Education (HSE)
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-2">
            GHSS Thrikkavu
          </p>
          <p className="text-neutral-600 dark:text-neutral-400 mb-4">
            Biology Science Stream
          </p>
          <div className="mt-6 space-y-2">
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              ✓ Strong foundation in Mathematics and Science
            </p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              ✓ Developed analytical thinking and research skills
            </p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto py-20 px-4 md:px-8 lg:px-10">
        <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-4">
          Education Journey
        </h2>
        <p className="text-neutral-700 dark:text-neutral-300 text-base md:text-lg max-w-2xl mb-10">
          A comprehensive academic background in Computer Science and Application, 
          building strong foundations in software development and technology.
        </p>
      </div>
      <Timeline data={educationData} />
    </div>
  );
};
