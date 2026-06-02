import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { LearningHub } from '../components/LearningHub';
import { Navbar } from '../components/Navbar';
import { Projects } from '../components/Projects';
import { Services } from '../components/Services';

export function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <LearningHub />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
