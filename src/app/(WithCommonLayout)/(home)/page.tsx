"use client";
import { AnimatedSection } from "@/components/animated-section";
import { ContactForm } from "@/components/home/rightPart/contactForm/ContactForm";
import EducationTimeline from "@/components/home/rightPart/EducationTimeline";
import { Button } from "@/components/ui/button";
import { education } from "@/lib/data";
import Experience from "@/components/home/rightPart/Experience";
import SkillsSection from "@/components/home/rightPart/SkillsSection";
import ProjectsSection from "@/components/home/rightPart/ProjectsSection";
import TechStackSection from "@/components/home/rightPart/HomePageFooter/TechStackSection";
import ContactDetails from "@/components/contactDetails/ContactDetails";

const HomePage = () => {
  return (
    <>
      <AnimatedSection id="about" delay={0.2} className="min-h-[auto] py-8 md:pb-12 md:pt-4 mb-0">
        <div className="mx-auto max-w-6xl md:px-8">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold">About Me</h2>
              <p className="max-w-3xl text-base leading-8 text-muted-foreground">
                I’m a passionate full-stack developer specializing in building responsive,
                high-performance web applications that combine creative design with robust technical
                execution. Currently, I focus on modern web development using React, Next.js,
                Node.js, Express, and MongoDB, delivering scalable and maintainable solutions.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
              <div className="space-y-6">
                <div className="space-y-6 prose max-w-none text-foreground">
                  <p>
                    My professional experience includes contributing as a Jr. Backend Developer and
                    Front-End Intern at RentYard Ltd., where I worked on both backend services and
                    dynamic frontend features for a property rental platform. I also served as Deputy
                    Project Manager at FIO, leading projects in the financial and social sectors,
                    which sharpened my leadership, strategic planning, and project coordination
                    skills.
                  </p>

                  <p>
                    Beyond coding, I enjoy developing innovative solutions, staying updated on
                    emerging technologies, and volunteering with the Atiyar Para Young Star Club. I
                    aim to build impactful applications while continuously growing as a software
                    engineer in collaborative environments.
                  </p>
                </div>

                <div className="rounded-3xl border border-border/30 bg-background/80 p-6">
                  <h3 className="mb-4 text-lg font-semibold">Education</h3>
                  <EducationTimeline items={education} />
                </div>
              </div>

              <aside className="rounded-3xl border border-border/30 bg-background/80 p-6">
                <h3 className="mb-4 text-lg font-semibold">Quick Facts</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>Full-stack developer (React / Next.js / Node.js)</li>
                  <li>Interested in scalable web systems & UX</li>
                  <li>Available for contract and full-time roles</li>
                </ul>
                <div className="mt-6">
                  <Button asChild size="sm">
                    <a href="#contact">Hire Me</a>
                  </Button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="experience" delay={0.3} >
        <h2 className="mb-6 text-3xl font-bold">Experience</h2>
        <Experience />

        <div>
          <SkillsSection />
        </div>
      </AnimatedSection>

      <AnimatedSection id="projects" delay={0.4} className="mb-0">
        <h2 className="mb-6 text-3xl font-bold">See My Works</h2>
        {/* Content */}
        <ProjectsSection />
      </AnimatedSection>

      <AnimatedSection id="contact" delay={0.5}>
        <h2 className="mb-6 text-4xl font-bold">Talk With Me</h2>
        {/* Content */}
        <ContactForm></ContactForm>
        <h2 className="mt-8 mb-6 text-4xl font-bold">Get in Touch</h2>
        <ContactDetails></ContactDetails>
      </AnimatedSection>
      <TechStackSection></TechStackSection>
    </>
  );
};

export default HomePage;
