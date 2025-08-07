

import Heared from './sections/Heared';// Ensure this path is correct  
import Hero from './sections/Hero'; // Ensure this path is correct
import Features from './sections/Features';
import Pracing from './sections/Pricing';
import Faq from './sections/Faq';
import Testimonials from './sections/Testimonials';
import Download from './sections/Download';
import Footer from './sections/Footer';


const App = () => {
  return (
    <main className="overflow-hidden">
    
       <Heared />
       <Hero/>
       <Features />
       <Pracing/>
       <Faq />
       <Testimonials/>
       <Download />
       <Footer />
    </main>
  )
}

export default App
