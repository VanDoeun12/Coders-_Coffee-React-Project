import React from 'react'
import BgImage from'../../assets/bg-slate.png';
import CoffeeMain from '../../assets/black.png';
import Navbar from '../Navbar/Navbar';
import {motion} from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const bgImage = {
    
    backgroundImage: `url(${BgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgrounRdRepeat: 'no-repeat',
}


const Hero = () => {

 const[sidebar, setSidebar] = React.useState(false);


  return (
  <main  style={bgImage} className='min-h-screen w-full bg-fixed relative'>
    <section className='min-h-[750px] w-full'>
        <div className="container">
            {/* Navbar Section */}
            <Navbar sidebar={sidebar} setSidebar={setSidebar}/>
            {/* ENd of Navbar Section */}


            {/* Hero Section */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center '>
            {/* Text Content Section */}
                <div className='text-lightOrange mt-[100px] md:mt-0 p-4 space-y-28 '>
                    <motion.h1 
                    initial={{opacity:0 ,y:-100}} whileInView={{opacity:1 ,y:0}} transition={{type:"spring", stiffness: 100, damping: 10, delay:1,}} className='text-7xl font-bold leading-tight ml-14'>
                        Blvck Tumbler
                    </motion.h1>
                    <motion.div 
                    initial={{opacity:0 ,y:100}} 
                    whileInView={{opacity:1 ,y:0}} transition={{
                        type:"spring", 
                        stiffness: 100, 
                        damping: 10, 
                        delay:1.2,
                    }}
                        
                        className='relative'>
                        <div className='relative z-10 space-y-4'>
                            <h1 className='text-2xl'>Black Lifestyle Lovers,</h1>
                            <h1 className='text-sm opacity-55 leading-loose'>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae sint voluptates natus animi dignissimos dolorem adipisci reprehenderit laboriosam. Illo, at architecto? Eaque nobis nesciunt rem. Dignissimos perspiciatis illo accusantium provident!
                            </h1>
                        </div>
                        <div className="absolute -top-6 -left-10 w-[250px] h-[190px] bg-gray-700/25">

                        </div>
                    </motion.div>
                </div>
            {/* End Of Text Content Section */}

            {/* Hero Image Section */}
                <div className=''>
                    <div className="relative ">
                        <motion.img 
                         initial={{opacity:0 ,scale:0}} whileInView={{opacity:1 ,scale: 1}} viewport={{once: true}} transition={{
                        type:"spring", 
                        stiffness: 100, 
                        damping: 10, 
                        delay:0.4,
                    }}
                        
                        src={CoffeeMain} alt="" className='relative z-40 h-[400px] md:h-[700px] img-shadow' />
                        {/* orange circle ring */}
                        <motion.div 
                         initial={{opacity:0 ,y:100}} whileInView={{opacity:1 ,y:0}} transition={{
                        type:"spring", 
                        stiffness: 100, 
                        damping: 10, 
                        delay:0.8,
                    }}
                        className='h-[180px] w-[180px] absolute top-24 -right-16 border-primary rounded-full z-10 border-[20px]'>

                        </motion.div>
                        {/* Big text section */}
                        <motion.div 
                         initial={{opacity:0 ,x:-100}} whileInView={{opacity:1 ,x:0}} transition={{
                        type:"spring", 
                        stiffness: 100, 
                        damping: 10, 
                        delay:0.8,
                    }}
                        className='absolute -top-20 left-[200px] z-[1]'>
                            <h1 className='text-[140px] scale-150 font-bold text-darkGray/40 leading-none'>Blvck Tumbler</h1>
                        </motion.div>
                    </div>
                </div>
            {/* End Of Hero Image Section */}

            {/* Third div Section */}
            <motion.div 
             initial={{opacity:0 ,y:100}} whileInView={{opacity:1 ,y:0}} transition={{
                        type:"spring", 
                        stiffness: 100, 
                        damping: 10, 
                        delay:1.2,
                    }}
            className='text-lightOrange mt-[100px] md:mt-0 p-4 space-y-28'>
                    <h1 className='opacity-0 text-7xl font-bold leading-tight ml-14'>
                        Blvck Tumbler
                    </h1>
                    <div className='relative'>
                        <div className='relative z-10 space-y-4'>
                            <h1 className='text-2xl'>Black Tumber</h1>
                            <h1 className='text-sm opacity-55 leading-loose'>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae sint voluptates natus animi dignissimos dolorem adipisci reprehenderit laboriosam. 
                            </h1>
                        </div>
                        <div className="absolute -top-6 -right-10 w-[250px] h-[190px] bg-darkGray/50">

                        </div>
                    </div>
                </motion.div>
                <div>
                    
                </div>
            {/* End of Third div Section */}


            </div>
         </div>
            {/* End of Hero Section */}


            {/* Sidebar Section */}

            {
                sidebar && (
                  
            <motion.div initial={{x: '100%'}} whileInView={{x:0}} className='absolute top-0 right-0 w-[140px] h-full bg-gradient-to-b from-primary/80 to-primaryDark/80 backdrop-blur-sm z-10 '>
            <div className='w-full h-full flex justify-center items-center'>
                <div className='flex flex-col justify-center items-center gap-6 text-white'>
                    {/* line */}
                    <div className='w-[1px] h-[70px] bg-white'></div>

                    {/* social Icons */}
                    <div className='inline-block p-2 rounded-full cursor-pointer border border-white'> 
                        <FaFacebookF className='text-2xl' />
                    </div>
                   
                    <div className='inline-block p-2 rounded-full cursor-pointer border border-white'>
                        <FaTwitter className='text-2xl'/>
                    </div>
                    
                    <div className='inline-block p-2 rounded-full cursor-pointer border border-white'>
                        <FaInstagram className='text-2xl'/>
                    </div>

                    <div className='w-[1px] h-[70px] bg-white'></div>

                </div>
            </div>
            </motion.div>
                )
            }


        {/* End of Sidebar Section */}
       

        
    </section>
  </main>

  )
}

export default Hero