"use client";
import { softSkills } from "@/lib/data/skills";
import { motion } from "framer-motion";
import { Users } from "lucide-react";

export default function SoftSkills() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      className="rounded-md p-0"
    >
      <div className="mb-4 flex items-center gap-3">
        <Users className="text-primary h-7 w-7" />
        <h3 className="text-lg font-bold">Core Competencies</h3>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {softSkills.map((skill) => (
          <div key={skill.title} className="rounded-md p-2 transition-colors">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 rounded-md p-2">{<skill.icon />}</div>
              <div>
                <h4 className="font-medium">{skill.title}</h4>
                <p className="text-muted-foreground mt-1 text-sm">{skill.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
