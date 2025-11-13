"use client";
import React from "react";
import { motion } from "framer-motion";
import { Card, CardTitle, CardDescription } from "./ui/card";

export const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "Java", "C", "JavaScript", "PHP"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Web Development",
      skills: ["HTML", "CSS", "React", "Django", "Tailwind CSS"],
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Databases",
      skills: ["MySQL", "MongoDB", "SQL Server"],
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "Visual Studio Code", "PowerPoint", "MS Word"],
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Electronics & Hardware",
      skills: [
        "Microprocessors",
        "Digital Electronics",
        "Electronic Communications",
        "Assembly Programming",
      ],
      color: "from-indigo-500 to-purple-500",
    },
    {
      title: "Soft Skills",
      skills: [
        "Problem Solving",
        "Leadership",
        "Project Management",
        "Team Player",
        "Communication",
      ],
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <div className="w-full bg-neutral-50 dark:bg-neutral-900 py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-neutral-700 dark:text-neutral-300 text-base md:text-lg max-w-2xl mb-16">
            A comprehensive skill set spanning programming, web development, databases, 
            and electronics with strong soft skills.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                <div
                  className={`h-2 w-full bg-gradient-to-r ${category.color} rounded-t-2xl mb-4`}
                />
                <CardTitle className="mb-4">{category.title}</CardTitle>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full text-sm font-medium hover:scale-105 transition-transform cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Languages & Interests */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardTitle className="mb-4">Languages</CardTitle>
              <div className="space-y-3">
                {["English", "Hindi", "Malayalam"].map((lang, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                    <span className="text-neutral-700 dark:text-neutral-300">
                      {lang}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardTitle className="mb-4">Interests</CardTitle>
              <div className="space-y-3">
                {["Travelling", "Gaming", "Coding", "Driving", "Movies"].map(
                  (interest, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
                      <span className="text-neutral-700 dark:text-neutral-300">
                        {interest}
                      </span>
                    </div>
                  )
                )}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
