const Features = () => {
  return (
    <div className="w-full py-20">
        <div className="w-full textstructure border-b border-amber-50 px-8 md:px-20">
            <h1 className="text-7xl font-bold mb-10">Featured projects</h1>
        </div>
        <div className="w-full flex gap-10 px-20 py-20 overflow-hidden">
            <div className="w-1/2 h-[70vh]">
                <div className="w-full h-full relative rounded-lg">
                    <h1 className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold -right-1/2 whitespace-nowrap z-10 text-[#cdea68] text-7xl tracking-tighter">Salience Labs</h1>
                    <img
                        src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-663x551.png"
                        alt="Featured Project"
                        className="w-full h-full object-cover rounded-lg"
                    />
                </div>
            </div>
            <div className="w-1/2 h-[70vh]">
                <div className="w-full h-full relative">
                    <h1 className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold right-1/2 whitespace-nowrap z-10 text-[#cdea68] text-7xl tracking-tighter">Cardboard Spaceship</h1>
                    <img
                        src="https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-663x551.png"
                        alt="Featured Project"
                        className="w-full h-full object-cover rounded-lg"
                    />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Features