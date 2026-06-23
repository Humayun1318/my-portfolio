"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="border-t border-border/50">
      <section className="mx-auto w-11/12 max-w-6xl rounded-3xl bg-gradient-to-br from-primary/10 via-card/50 to-secondary/5 backdrop-blur-sm px-6 md:px-12 py-12 md:py-16 shadow-sm border border-border/30 mt-16">
        <div className="flex flex-col items-center justify-between gap-8 md:gap-12">
          {/* Left Section with Image and Intro */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex flex-col items-center gap-4 md:flex-row md:flex-1"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full" />
              <Image
                src="/favicon.svg"
                alt="Profile"
                width={70}
                height={70}
                className="relative rounded-full object-cover border-2 border-primary/30"
              />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-foreground">I&rsquo;m Humayun Kabir</h3>
              <p className="text-muted-foreground text-sm mt-1">
                Web Developer from Chattogram, Bangladesh
              </p>
            </div>
          </motion.div>

          {/* Center Navigation Links */}
          <motion.ul
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 gap-x-12 gap-y-3 text-sm md:grid-cols-3 text-center md:text-left"
          >
            {[
              { href: "/#projects", label: "Projects" },
              { href: "/#about", label: "About me" },
              { href: "/#experience", label: "Experience" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </motion.ul>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="md:flex-1 text-center md:text-right"
          >
            <Link href="/#contact">
              <Button size="lg" className="rounded-full px-6 font-semibold inline-flex items-center gap-2 group">
                Talk with me
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Copyright Section */}
      <div className="mx-auto w-11/12 max-w-6xl pt-12 md:pt-16">
        <div className="border-t border-border/30 py-6 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Humayun Kabir. All rights reserved. Built with{" "}
            <span className="text-primary font-semibold">Next.js</span> &amp;{" "}
            <span className="text-primary font-semibold">TypeScript</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
