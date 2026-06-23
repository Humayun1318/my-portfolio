"use client";
import { services } from "@/lib/data/skills";
import { motion } from "framer-motion";

import { Rocket } from "lucide-react";

export default function Services() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="h-fit rounded-md p-0"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Rocket className="text-primary h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold tracking-tight">Development Services</h3>
      </div>

      <div className="space-y-3">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group flex items-start gap-3 p-3 rounded-md hover:bg-primary/5 transition-colors duration-200"
          >
            <div className="bg-primary/10 group-hover:bg-primary/20 rounded-md p-2.5 transition-all duration-300 flex-shrink-0">
              <service.icon className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">{service.title}</h4>
              <p className="text-muted-foreground mt-1 text-xs">{service.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
