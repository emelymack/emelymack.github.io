import { useEffect, useRef, useState } from "react";
import style from "../../assets/css/Layout.module.scss";
import { motion } from "framer-motion";

interface ToggleBtnProps {
  options: string[];
  activeOption: string;
  onOptionChange: (option: string) => void;
  className?: string;
}

const ToggleBtn = ({
  options,
  activeOption,
  onOptionChange,
  className = "",
}: ToggleBtnProps) => {
  
  return (
    <div
      className={`btn-group ${style.navGroup}`}
      role="group"
      aria-label="Navigation toggle"
    >
      {options.map((option) => (
        <motion.button
          key={option}
          type="button"
          onClick={() => onOptionChange(option)}
          whileHover={{
            scale: 1.2,
            transition: { duration: 0.3, ease: "easeInOut" },
          }}
          whileTap={{ scale: 0.95 }}
          className={`btn ${activeOption === option && style.navItemActive}
          ${style.navItem}
        `}
        >
          <a
            href={`#${option.toLowerCase()}`}
            className={`${style.navItemLink}`}
          >
            {option}
          </a>
        </motion.button>
      ))}
    </div>
  );
};

export default ToggleBtn;
