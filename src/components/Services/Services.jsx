import React from 'react'
import {delay, motion} from 'framer-motion';
import Coffee1 from '../../assets/coffee1.png'
import Coffee2 from '../../assets/coffee2.png'
import Coffee3 from '../../assets/coffee3.png'
import { div, image, title } from 'framer-motion/client';


const servicesData = [
    {
        id: 1,
        image: Coffee1,
        title: "Black Coffee",
        subtitle:"lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
        id: 2,
        image: Coffee3,
        title: "Hot Coffee",
        subtitle:"lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
        id: 3,
        image: Coffee2,
        title: "Cold Coffee",
        subtitle:"lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },

]

const cardVariants = {
    hidden: {opacity: 0, y: 20},
    visible: {
        opacity: 1, y: 0,
        transition: {
            // duration: 0.4 
            // Increase duration for smoother animation
            type: "spring",
            stiffness: 150,
            damping: 10,
            ease:"easeInOut", // Use an easing function
        }
    }
}

const containerVariants = {
    hidden : {opacity:1},
    visible: {
        opacity: 1,
        transition: {
            delay: 0.6,
            staggerChildren: 0.4, // delay between animation
        }
    }
}
const Services = () => {
  return (
    <div className='container my-16 space-y-4'>
        {/* Header section */}
        <div className='text-center max-w-lg mx-auto space-y-2'>
            <motion.h1 
            initial ={{opacity: 0, y: 100}}
            whileInView={{opacity: 1, y: 0}}
            transition = {{
                type:"spring",
                stiffness: 150,
                damping: 10,
                delay: 0.2,
                //added delay for the first alement
            }}
            className='text-3xl font-bold text-lightGray'>
                Fresh and <span className='text-primary'>Tasty coffee</span>
            </motion.h1>
            <motion.p
             initial ={{opacity: 0, scale: 0.5}}
            whileInView={{opacity: 1, scale: 1}}
            transition = {{
                type:"spring",
                stiffness: 150,
                damping: 10,
                delay: 0.4,
                //added delay for the first alement
            }}
            className='text-sm opacity-50'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure eum aut officiis perspiciatis rem, ea, dolor nulla nihil velit vel quos. Facilis alias dolorum omnis suscipit, repudiandae assumenda saepe unde!

            </motion.p>
        </div>
        {/* End of Header section */}

        {/* Card Section */}
            <motion.div 
            variants={containerVariants}
            initial ="hidden"
            whileInView={"visible"}
            viewport={{amount: 0.8}}
            
            className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
                {
                    servicesData.map((services) =>(
                        <motion.div
                        variants={cardVariants}
                        className='text-center p-4 space-y-6'>
                            <img src={services.image} alt="" 
                            className='img-shadow2 max-w-[200px] mx-auto hover:scale-110 duration-300  cursor-pointer'
                            />
                            <div className='space-y-2'>
                                <h1 className='text-2xl font-bold text-primary'>{services.title}

                                </h1>
                                <p >
                                    {services.subtitle}
                                </p>
                            </div>
                        </motion.div>
                    ))
                }
            </motion.div>
        {/* End of Card section */}
    </div>
  )
}

export default Services;