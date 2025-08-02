import { useEffect, useLayoutEffect } from "react";

export const useScrollSpy = (
  sectionIds: string[],
  setActiveSection: (id: string) => void
) => {

  
  useLayoutEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            console.log(entry);
            
            const id = entry.target.getAttribute("id");
            if (id) setActiveSection(capitalize(id))
              console.log(id&&capitalize(id));
              
          }
        });
      },
      {
        root: null,
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0.1,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id.toLowerCase());
      if (el) {
        console.log("Observando sección:", id.toLowerCase());
        observer.observe(el);
      } else {
        console.warn("No se encontró la sección:", id.toLowerCase());
      }
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id.toLowerCase());
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [setActiveSection]);
};

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);