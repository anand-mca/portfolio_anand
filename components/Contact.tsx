"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import { Card } from "./ui/card";

export const Contact = () => {
  return (
    <div className="w-full bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-950 py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-neutral-700 dark:text-neutral-300 text-base md:text-lg max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, 
            or just having a chat about technology and innovation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                <a
                  href="mailto:anandvijayan124@gmail.com"
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                      Email
                    </p>
                    <p className="text-neutral-600 dark:text-neutral-400">
                      anandvijayan124@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:9037914954"
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                      Phone
                    </p>
                    <p className="text-neutral-600 dark:text-neutral-400">
                      +91 9037914954
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-lg">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                      Location
                    </p>
                    <p className="text-neutral-600 dark:text-neutral-400">
                      Nandanam (H) PO Gramam<br />
                      Veliyancode, Malappuram<br />
                      Kerala, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-6">
                Connect With Me
              </h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com/anand-mca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-neutral-800 dark:bg-neutral-700 hover:bg-neutral-700 dark:hover:bg-neutral-600 flex items-center justify-center transition-all hover:scale-110"
                >
                  <Github className="w-7 h-7 text-white" />
                </a>
                <a
                  href="https://www.linkedin.com/in/anand-vijayan-508627271/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center transition-all hover:scale-110"
                >
                  <Linkedin className="w-7 h-7 text-white" />
                </a>
                <a
                  href="mailto:anandvijayan124@gmail.com"
                  className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 flex items-center justify-center transition-all hover:scale-110"
                >
                  <Send className="w-7 h-7 text-white" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form or Call to Action */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-2 border-dashed border-neutral-300 dark:border-neutral-700">
              <div className="h-full flex flex-col justify-center items-center text-center p-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mb-6">
                  <Send className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-4">
                  Let's Work Together
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-8 max-w-md">
                  I'm currently looking for new opportunities in full-stack development, 
                  Python programming, and web development. Feel free to reach out!
                </p>
                <a
                  href="mailto:anandvijayan124@gmail.com"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold rounded-full transition-all hover:scale-105 shadow-lg"
                >
                  <Mail className="w-5 h-5" />
                  Send Me an Email
                </a>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 pt-8 border-t border-neutral-200 dark:border-neutral-800 text-center"
        >
          <p className="text-neutral-600 dark:text-neutral-400">
            © {new Date().getFullYear()} Anand Vijayan. Built with React, Next.js, and Tailwind CSS.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
