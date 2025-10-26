import React from "react";
import Cards from "./Cards";
import { Link } from "react-router-dom";
import list from "../../public/list.json";

function WorkoutDetails() {
  return (
    <>
      <div className="min-h-screen bg-base-100 dark:bg-slate-900 dark:text-white pt-28">
        <div className=" max-w-screen-2xl container mx-auto md:px-20 px-4">
          <div className="items-center justify-center text-center">
            <h1 className="text-2xl  md:text-4xl">
              Our Complete{" "}
              <span className="text-pink-500"> Workout Library</span>
            </h1>
            <p className="mt-12 text-justify">
              Explore our complete library of expertly designed workout plans tailored to every fitness goal and lifestyle. Whether you're aiming to build muscle, burn fat, boost endurance, or improve flexibility, we’ve got you covered. Choose from strength training, HIIT, cardio, yoga, and active recovery programs crafted by certified trainers. Each plan comes with step-by-step instructions, exercise demos, and weekly schedules to keep you on track. No matter your fitness level—beginner, intermediate, or advanced—there’s a routine that fits your needs. Track your progress, stay motivated, and transform your body with structured, results-driven plans. Start your fitness journey today with confidence and clarity.Workout today for better health tommorow.
            </p>
            <Link to="/">
              <button className="mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300">
                Back to Home
              </button>
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {list.map((item) => (
              <Cards key={item.id} item={item} cardType="detailed" />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default WorkoutDetails;
