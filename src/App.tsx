import { MotionConfig } from "framer-motion";
import { About } from "./components/sections/About";
import { Contact, Footer } from "./components/sections/Contact";
import { Experience } from "./components/sections/Experience";
import { Expertise } from "./components/sections/Expertise";
import { Hero } from "./components/sections/Hero";
import { Navbar } from "./components/sections/Navbar";
import { Skills } from "./components/sections/Skills";
import { Systems } from "./components/sections/Systems";
import { CursorGlow } from "./components/ui/CursorGlow";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";

const sections = [
  ["hero", Hero],
  ["about", About],
  ["expertise", Expertise],
  ["experience", Experience],
  ["systems", Systems],
  ["skills", Skills],
  ["contact", Contact],
] as const;

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="noise relative">
        <CursorGlow />
        <ErrorBoundary name="navbar">
          <Navbar />
        </ErrorBoundary>
        <main>
          {sections.map(([name, Section]) => (
            <ErrorBoundary key={name} name={name}>
              <Section />
            </ErrorBoundary>
          ))}
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
