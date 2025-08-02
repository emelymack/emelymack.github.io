import { useAppSelector } from '../../hooks/hooks'
import style from '../../assets/css/Hero.module.scss'
import { motion } from "framer-motion"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const letterVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1, 
    transition: {
      //type: "spring",
      damping: 12,
      stiffness: 100
    }
  }
}

const HeroTitle = () => {
  const language: string = useAppSelector(state => state.language)

  const greeting = (language === 'eng') ? "Hi, I'm Emely" : "Hola, soy Emely"
  const splitTitle = greeting.split("").map(char => char === " " ? "\u00A0" : char)

  return (
    <h1 className={`me-3 mb-0 ${style.title} text-lg-start`}>
       <motion.span
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ display: "inline-block" }}  
      >
        {
          splitTitle.map((char, i) => (
            <motion.span
              key={i}
              variants={letterVariants}
              style={{ display: "inline-block" }}
              className='display-2 fw-lighter'
            >
              {char}
            </motion.span>
          ))
        }
      </motion.span>
      <br className='d-none d-lg-block'/> 
    </h1>
  )
}

export default HeroTitle