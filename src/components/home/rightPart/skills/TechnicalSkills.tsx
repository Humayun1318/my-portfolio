/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Code } from "lucide-react";
import { technicalSkills } from "@/lib/data/skills";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function TechnicalSkills() {
  return (
    <div className="rounded-2xl p-0">
      <div className="mb-6 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Code className="text-primary h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold tracking-tight">Technical Proficiencies</h3>
      </div>

      <div className="space-y-6">
        {technicalSkills.map((category, catIndex) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: catIndex * 0.05 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 pb-3">
              <category.icon className="text-primary h-5 w-5" />
              <h4 className="text-base font-semibold">{category.name}</h4>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {category.items.map((skill, skillIndex) => (
                <SkillItem key={skill.name} skill={skill} index={skillIndex} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SkillItem({ skill, index }: { skill: any; index: number }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.02 }}
            className="group bg-muted/30 hover:bg-primary/10 dark:bg-muted/10 dark:hover:bg-primary/5 rounded-xl p-3.5 transition-all duration-300 cursor-help border border-transparent hover:border-primary/30"
          >
            <div className="mb-2 flex items-center gap-2">
              <Image
                src={skill.icon}
                alt={skill.name}
                width={20}
                height={20}
                className="h-5 w-5 rounded-sm"
              />
              <span className="font-medium text-xs sm:text-sm truncate group-hover:text-primary transition-colors">{skill.name}</span>
            </div>
            <div className="bg-muted/50 dark:bg-muted/20 relative h-1.5 w-full rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className={`absolute h-full rounded-full bg-gradient-to-r ${skill.color}`}
              />
            </div>
            <div className="text-muted-foreground mt-1.5 text-right text-xs">{skill.proficiency}</div>
          </motion.div>
        </TooltipTrigger>
        <TooltipContent className="z-50">
          {skill.status === "learning" ? (
            <span className="rounded-full bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 px-2 py-1 text-xs font-medium">
              Learning
            </span>
          ) : (
            <span className="text-foreground text-xs">{skill.proficiency}</span>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
