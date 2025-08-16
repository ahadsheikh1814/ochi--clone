import About from "./components/About"
import Eyes from "./components/Eyes"
import LandingPage from "./components/LandingPage"
import Marquee from "./components/Marquee"
import Navbar from "./components/Navbar"
import Features from "./components/Features"
import LocomotiveScroll from 'locomotive-scroll';
import Text from "./components/Text"


function App() {
  const locomotiveScroll = new LocomotiveScroll();

  return (
    <main className="text-white bg-black">
      <Navbar/>
      <LandingPage/>
      <Marquee/>
      <About/>
      <Eyes/>
      <Features/>
      <Text/>
    </main>
  )
}

export default App
