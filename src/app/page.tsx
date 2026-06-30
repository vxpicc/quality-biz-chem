import { Preloader } from '@/components/Preloader'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Mission } from '@/components/sections/Mission'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'
import { GlobalExport } from '@/components/sections/GlobalExport'
import { Products } from '@/components/sections/Products'
import { Specialization } from '@/components/sections/Specialization'
import { BoardOfDirectors } from '@/components/sections/BoardOfDirectors'
import { Achievements } from '@/components/sections/Achievements'
import { Stats } from '@/components/sections/Stats'
import { Enquiry } from '@/components/sections/Enquiry'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Mission />
        <WhyChooseUs />
        <GlobalExport />
        <Products />
        <Specialization />
        <BoardOfDirectors />
        <Achievements />
        <Stats />
        <Enquiry />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
