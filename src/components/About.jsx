const About = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.45" className="bg-[#cdea68] text-[#212121] rounded-tr-3xl rounded-tl-3xl px-24">
        <div className=" py-30 border-b-2 border-[#212121]">
            <h1 className="ab__text text-[3.5vw] leading-17">
                Ochi is a strategic presentation agency for forward-thinking businesses that need to raise funds, sell products, explain complex ideas, and hire great people.
            </h1>
        </div>
        <div className="w-full flex">
            <div className="w-1/2 py-20">
                <h1 className="ab__text  text-7xl">Our approach:</h1>
                <button className="ab__text bg-[#212121] text-white px-8 py-5 rounded-full mt-4 flex items-center gap-2">
                    READ MORE
                    <span className="w-2 h-2 rounded-full bg-white"></span>
                </button>
            </div>
            <div className="w-1/2 rounded-3xl h-[70vh] bg-[#212121] my-20 overflow-hidden">
                <img src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-663x469.jpg" alt="Peoples" className="h-full w-full" />
            </div>
        </div>
    </div>
  )
}

export default About