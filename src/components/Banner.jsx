import React, { useState } from "react";
import banner from "../../public/Banner.jpg"; // Your banner image

function Banner() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <>
      <div className="bg-base-100 dark:bg-slate-900 dark:text-white">
        <div className=" max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
          <div className="w-full order-2 md:order-1 md:w-1/2 mt-12 md:mt-32">
            <div className="space-y-8">
              <h1 className="text-2xl md:text-4xl font-bold">
                Forge Your Best Self, One{" "}
                <span className="text-pink-500">Workout at a Time!</span>
              </h1>
              <p className="text-sm md:text-xl">
                Welcome to FitLife, your personal guide to a stronger, healthier you. We provide clear, effective workout plans designed for all fitness levels. Stop guessing and start achieving your goals today with our expert-curated routines.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
                <a href="/workouts" className="w-full sm:w-auto">
                    <button className="btn btn-secondary w-full">Explore Workouts</button>
                </a>
                {/* This button now opens the video modal */}
                <button onClick={() => setShowVideo(true)} className="btn btn-outline w-full sm:w-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Watch Intro
                </button>
              </div>
            </div>
          </div>
          {/* Reverted back to an image */}
          <div className="order-1 w-full mt-20 md:w-1/2">
            <img
              src={banner}
              className="md:w-[550px] md:h-[460px] md:ml-12 rounded-lg"
              alt="Person working out"
              onError={(e) => { e.currentTarget.src = 'https://placehold.co/550x460/f472b6/ffffff?text=Get+Fit'; }}
            />
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
          <div className="relative bg-white dark:bg-slate-800 rounded-lg w-11/12 md:w-3/4 lg:w-1/2">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-xl font-bold z-10"
            >
              &times;
            </button>
            <div className="aspect-w-16 aspect-h-9">
              {/* IMPORTANT: The video file 'promo.mp4' must be in the /public folder.
                The src path should be absolute from the root, like "/promo.mp4".
              */}
              <video 
                className="w-full h-full rounded-lg"
                src="/promo.mp4" 
                controls 
                autoPlay
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Banner;
