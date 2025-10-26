import React from 'react'
import Navbar from '../components/Navbar';
import Banner from '../components/banner';
import FeaturedWorkouts from '../components/FeaturedWorkouts';
import Footer from '../components/Footer';
// import Navbar from './components/Navbar'
// import Banner from './components/Banner'
// import FeaturedWorkouts from './components/FeaturedWorkouts' // Changed from Freebook
// import Footer from './components/Footer'

function Home() {
  return (
    <>
        <Navbar/>
        <Banner/>
        <FeaturedWorkouts/>
        <Footer/>
    </>
  )
}

export default Home;

// import React from 'react'
// import Navbar from '../components/Navbar'
// import Banner from '../components/banner'
// import Freebook from '../components/FreeBook'
// import Footer from '../components/Footer'

// function Home() {
//   return (
//     <>
//         <Navbar/>
//         <Banner/>
//         <Freebook/>
//         <Footer/>
//     </>
//   )
// }

// export default Home
