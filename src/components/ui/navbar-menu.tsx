/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import type React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const transition = {
  type: "spring",
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

export const MenuItem = ({
  setActive,
  active,
  item,
  children,
  className,
}: {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
  className?: string;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <div
      onMouseEnter={() => setActive(item)}
      className={cn(
        "relative",
        item === "Selected Works" ? "hidden md:block" : "",
        pathname === "/" && item === "Home" ? "hidden" : "",
        className
      )}
    >
      <motion.p
        transition={{ duration: 0.3 }}
        className={cn(
          "cursor-pointer rounded-full px-2 py-1 transition-all duration-200",
          item === active
            ? "bg-background/90 text-blue-600 dark:bg-background/90 dark:text-blue-400"
            : "text-foreground hover:text-blue-600 dark:text-white dark:hover:text-blue-400",
          "hover:underline underline-offset-4"
        )}
        onClick={() => {
          if (item === "Home") {
            router.push("/");
          }
        }}
      >
        {item}
      </motion.p>
      {active !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={transition}
        >
          {active === item && (
            <div className="absolute top-[calc(100%_+_1.2rem)] left-1/2 -translate-x-1/2 transform -mt-1">
              <motion.div
                transition={transition}
                layoutId="active" // layoutId ensures smooth animation
                className="overflow-hidden rounded-2xl border border-border/30 bg-background/90 shadow-xl backdrop-blur-sm dark:border-white/[0.2] dark:bg-background/10"
              >
                <motion.div
                  layout // layout ensures smooth animation
                  className="h-full w-max p-4"
                >
                  {children}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export const Menu = ({
  setActive,
  children,
}: {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
}) => {
  return (
    <nav
      onMouseLeave={() => setActive(null)} // resets the state
      className="shadow-input relative flex justify-center gap-8 space-x-4 rounded-full border border-transparent bg-background/90 px-4 py-3 dark:border-white/[0.2] dark:bg-background/10"
    >
      {children}
    </nav>
  );
};

export const ProductItem = ({
  id,
  title,
  description,
  src,
  fullstack,
}: {
  id: string | number;
  title: string;
  description: string;
  src: string;
  fullstack: string | undefined;
}) => {
  return (
    <Link
      href={`/projects/${id}`}
      className="group flex flex-col space-y-2 rounded-3xl border border-transparent bg-background/90 p-3 transition-all duration-200 hover:border-blue-500/40 hover:bg-background/95 dark:bg-background/10 dark:hover:bg-background/20 sm:flex-row sm:space-y-0 sm:space-x-2"
    >
      <Image
        src={src || "/placeholder.svg"}
        width={140}
        height={70}
        alt={title}
        className="w-full max-w-[140px] shrink-0 rounded-md shadow-none sm:w-auto"
      />
      <div>
        <h4 className="mb-1 text-xl font-bold text-black dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
          {title}
          {`${fullstack ? " (Fullstack)" : ""}`}
        </h4>
        <p className="max-w-[10rem] text-sm text-neutral-700 dark:text-neutral-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
          {description}
        </p>
      </div>
    </Link>
  );
};

export const HoveredLink = ({ children, ...rest }: any) => {
  return (
    <a {...rest} className="cursor-pointer text-neutral-700 hover:text-black dark:text-neutral-200">
      {children}
    </a>
  );
};
