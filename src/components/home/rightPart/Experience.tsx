
// "use client";

// import { experiences } from "@/lib/data";
// import { motion } from "framer-motion";
// import { Briefcase } from "lucide-react";

// export default function Experience() {
//   return (
//     <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
//       {/* Introductory Text */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="mb-8 text-center"
//       >
//         <p className="text-muted-foreground text-lg leading-relaxed">
//           {/* My academic and personal projects form the foundation of my experience, and having
//           recently graduated, I am eager to gain professional experience in a{" "}
//           <span className="text-foreground font-semibold">dynamic environment</span>. */}
//           My experience spans both frontend and backend development, along with leadership roles in
//           project coordination. I focus on building scalable, performant applications while
//           continuously growing as a software engineer.
//         </p>
//       </motion.div>

//       {/* Experience List */}
//       <div className="space-y-6">
//         {experiences.map((experience, index) => (
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 0.4, delay: index * 0.1 }}
//             className="w-full"
//           >
//             {/* Experience Card */}
//             <div className="bg-card w-full rounded-xl p-4 shadow-sm transition-all hover:shadow-md">
//               <div className="flex items-start gap-3">
//                 <div className="bg-primary/10 mt-1 flex h-10 w-10 items-center justify-center rounded-lg p-2">
//                   <Briefcase className="text-primary h-5 w-5" />
//                 </div>

//                 <div className="flex-1">
//                   <h3 className="text-foreground text-lg font-semibold">{experience.title}</h3>
//                   <p className="text-muted-foreground text-sm font-medium">{experience.company}</p>
//                   <p className="text-muted-foreground mt-0.5 text-sm">{experience.duration}</p>
//                 </div>
//               </div>

//               <ul className="mt-3 space-y-1.5 pl-1">
//                 {experience.description.map((point, i) => (
//                   <li
//                     key={i}
//                     className="text-muted-foreground before:bg-primary relative pl-4 before:absolute before:top-2 before:left-0 before:h-1.5 before:w-1.5 before:rounded-full"
//                   >
//                     {point}
//                   </li>
//                 ))}
//               </ul>

//               {/* Skills Tags */}
//               <div className="mt-3 grid w-full grid-cols-2 gap-2">
//                 {experience.skills.map((skill, i) => (
//                   <span
//                     key={i}
//                     className="bg-primary/10 text-primary rounded-md px-2.5 py-1 text-sm font-medium"
//                   >
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }
"use client";

import { experiences, type ExperienceType } from "@/lib/data";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

// Badge config — purely additive, zero layout impact
const typeBadge: Record<ExperienceType, { label: string; className: string }> = {
  "full-time": {
    label: "Full-time",
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  internship: {
    label: "Internship",
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  "non-tech": {
    label: "Non-tech",
    className: "bg-muted text-muted-foreground",
  },
};

export default function Experience() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Introductory Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center"
      >
        <p className="text-muted-foreground text-lg leading-relaxed">
          I have shipped production code across both frontend and backend at a US-based remote
          company, built full-stack systems end to end, and led cross-functional teams — focused
          throughout on{" "}
          <span className="text-foreground font-semibold">
            clean architecture, measurable impact, and continuous delivery
          </span>
          .
        </p>
      </motion.div>

      {/* Experience List */}
      <div className="space-y-6">
        {experiences.map((experience, index) => {
          const badge = typeBadge[experience.type];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="w-full"
            >
              {/* Experience Card */}
              <div className="bg-card w-full rounded-xl p-4 shadow-sm transition-all hover:shadow-md">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 mt-1 flex h-10 w-10 items-center justify-center rounded-lg p-2">
                    <Briefcase className="text-primary h-5 w-5" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-foreground text-lg font-semibold">{experience.title}</h3>

                    {/* Company row with type badge */}
                    <div className="mt-0.5 flex flex-wrap items-center gap-2">
                      <p className="text-muted-foreground text-sm font-medium">
                        {experience.company}
                      </p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <p className="text-muted-foreground mt-0.5 text-sm">
                      {experience.duration} &middot; {experience.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-3 space-y-1.5 pl-1">
                  {experience.description.map((point, i) => (
                    <li
                      key={i}
                      className="text-muted-foreground before:bg-primary relative pl-4 before:absolute before:top-2 before:left-0 before:h-1.5 before:w-1.5 before:rounded-full"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Skills Tags */}
                <div className="mt-3 grid w-full grid-cols-2 gap-2">
                  {experience.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="bg-primary/10 text-primary rounded-md px-2.5 py-1 text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
