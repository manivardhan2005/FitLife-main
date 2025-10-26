import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WorkoutDetails from '../components/WorkoutDetails';

function Workouts() { // Renamed from Courses
  return (
    <>  
        <Navbar/>
        <div className="min-h-screen">
            <WorkoutDetails/>
        </div>
        <Footer/>
    </>
  )
}

export default Workouts;