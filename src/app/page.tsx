import { About } from "@/components/About";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Skills } from "@/components/Skills";
import { getExperience } from "@/lib/experience-server";
import { getProjects } from "@/lib/projects-server";

export default async function Home() {
  const [{ projects }, jobs] = await Promise.all([getProjects(), getExperience()]);
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero projectCount={projects.length} />
        <About />
        <Experience jobs={jobs} />
        <Skills />
        <Projects projects={projects} />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
