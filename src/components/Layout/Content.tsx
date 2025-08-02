import { AboutMe } from "../AboutMe/AboutMe";
import { Hero } from "../Hero/Hero";
import { Contact } from "../Contact/Contact";
import { Projects } from "../Projects/Projects";

export const Content = () => (
  <div id="scroll-container" className="scroll-container">
    <section className="snap-section"><Hero /></section>
    <section className="snap-section"><AboutMe /></section>
    <section className="snap-section"><Projects /></section>
    <section className="snap-section"><Contact /></section>
  </div>
);
