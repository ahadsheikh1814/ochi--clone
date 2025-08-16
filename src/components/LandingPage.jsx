import { motion } from "motion/react";
import { FaArrowUp } from "react-icons/fa6";

const LandingPage = () => {
return (
    <div data-scroll data-scroll-section data-scroll-speed="-.4" className="w-full mb-52">
        <div className="mt-45 px-8 md:px-20">
            <div className="masker">
                <h1 className="uppercase leading-tight md:leading-[6vw] text-5xl md:text-9xl tracking-tighter font-black">
                    We create
                </h1>
            </div>
            <div className="masker flex gap-0 items-center">
                <motion.div
                    initial={{width:0}}
                    animate={{width:"9vw"}}
                    transition={{ duration:1, ease:[0.76,0,0.24,1]}}
                    className="bg-red-500 w-36 h-24 rounded-xl overflow-hidden mt-3 ml-1"
                >
                    <img src="https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg" alt="." className="w-full h-full bg-cover" />
                </motion.div>
                <h1 className="uppercase leading-tight md:leading-[6vw] text-5xl md:text-9xl tracking-tighter font-black">
                    eye-opening
                </h1>
            </div>
            <div className="masker">
                <h1 className="uppercase leading-tight md:leading-[6vw] text-5xl md:text-9xl tracking-tighter font-black">
                    presentations
                </h1>
            </div>
        </div>
        <div className="border-t border-amber-50 mt-16 md:mt-24 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0 px-8 md:px-20 py-5">
            <div className="flex flex-col md:flex-row gap-2 md:gap-0">
                {[
                    "For public and private companies",
                    "From the first pitch to IPO",
                ].map((text, index) => (
                    <div
                        key={index}
                        className="text-amber-50 text-lg md:text-xl font-semibold py-4 md:px-8"
                    >
                        {text}
                    </div>
                ))}
            </div>
            <div className="flex items-center gap-4 mt-4 md:mt-0 ">
                <button className="text-amber-50 border-2 border-amber-50 rounded-full text-lg md:text-xl font-semibold px-6 md:px-8 py-2 hover:bg-amber-50 hover:text-black transition">
                    Get in touch
                </button>
                <span className="inline-flex items-center justify-center rotate-45 text-amber-50 text-2xl rounded-full border-2 border-amber-50 p-2">
                    <FaArrowUp />
                </span>
            </div>
        </div>
    </div>
)
}

export default LandingPage