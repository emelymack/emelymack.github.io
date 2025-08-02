import style from '../../assets/css/Hero.module.scss'
import { useAppSelector } from '../../hooks/hooks'
import Lottie from 'lottie-react';
import animation from '../../assets/lotties/banner-lottie.json'
import HeroTitle from './HeroTitle';

export const Hero = () => {
  const language: string = useAppSelector(state => state.language)

  const greeting = (language === 'eng') ? 'Welcome' : 'Welcome'
  const name = (language === 'eng') ? "I'm Emely Mack" : 'Me llamo Emely Mack'
  const btnTxt = (language === 'eng') ? "Contact me" : 'Contactame'
  const subtitle = (language === 'eng') ? "With a full stack education and hands-on cloud experience, I focus on frontend development while leveraging cloud-native practices like serverless architectures and Infrastructure as Code. I bring together UX awareness, performance thinking, and a warm, human-centered approach to modern web development" : 'Soy una Desarrolladora Web Frontend apasionada y enfocada en construir sitios web hermosos, funcionales y responsive que atrapen tu mirada y mejoren tu user experience'



  return (
    <div id='home' className={style.Hero}>
      <div className='container d-flex align-items-center justify-content-start py-4 px-4 px-lg-0 animate__animated animate__fadeIn'>
        <div className="row">
          <div className="col d-flex justify-content-center">
            <Lottie animationData={animation} loop={true} style={{width: '100%'}} className='animate__animated animate__fadeIn animate__delay-1s' />
          </div>
          <div className="col d-flex flex-column justify-content-center align-items-center align-items-lg-start ps-0">
            <HeroTitle />
            <span className='fw-medium'>Frontend-focused developer <br/>with a cloud mindset.</span>
            <div className='animate__animated animate__fadeIn animate__delay-1s'>
              <p className='mt-5 mb-2 text-md-start' style={{fontSize: '20px'}}>
                With a full stack education and hands-on cloud experience,
                <br className='d-none d-lg-block' />
                I focus on frontend development while leveraging cloud-native practices like serverless architectures and Infrastructure as Code.
              </p>
              <p className='text-md-start' style={{fontSize: '20px'}}>
                I bring together UX awareness, performance thinking, and a warm, human-centered approach to modern web development.
              </p>
            </div>
            {/* <a href="#contact" className='btn btn-secondary px-4'>{btnTxt}!</a> */}
          </div>
        </div>
      </div>
    </div>
    
  )
}