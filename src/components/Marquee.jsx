import { motion } from "motion/react"

const Marquee = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed=".1" className="w-full bg-[#004d43] rounded-tl-3xl rounded-tr-3xl pt-32 pb-18">
        <div className="border-t-[1px] border-b-[1px] border-amber-50 flex items-center whitespace-nowrap overflow-hidden">
            <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear",repeat:Infinity, duration:5}} className="font-bold mq__text text-[15vw] pr-20">WE ARE OCHI </motion.h1>
            <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear",repeat:Infinity, duration:5}} className="font-bold mq__text text-[15vw] pr-20"> WE ARE OCHI </motion.h1>
            <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear",repeat:Infinity, duration:5}} className="font-bold mq__text text-[15vw] pr-20"> WE ARE OCHI</motion.h1>
        </div>
    </div>
  )
}

export default Marquee