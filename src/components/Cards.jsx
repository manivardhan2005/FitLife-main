
import React from "react";

function Cards({ item, cardType = "detailed" }) {
  if (cardType === "preview") {
    // Simple card for the homepage slider
    return (
      <div className="mt-4 my-3 p-3">
        <div className="card w-92 bg-base-100 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border">
          <figure>
            <img 
              src={item.image} 
              alt={item.name} 
              className="h-48 w-full object-cover"
              // loading="lazy"
              onError={(e) => { e.currentTarget.src = `https://placehold.co/400x300/f472b6/ffffff?text=${item.name.replace(' ', '+')}`; }}
            />
          </figure>
          <div className="card-body p-4 text-center">
            <h2 className="card-title justify-center text-lg font-bold">{item.name}</h2>
            <p className="text-sm">{item.title}</p>
          </div>
        </div>
      </div>
    );
  }

  // Detailed card for the /workouts page
  return (
    <>
      <div className="mt-4 my-3 p-3">
        <div className="card w-92 bg-base-100 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border">
          <figure>
            <img 
              src={item.image} 
              alt={item.name} 
              className="h-56 w-full object-cover"
              onError={(e) => { e.currentTarget.src = `https://placehold.co/400x300/f472b6/ffffff?text=${item.name.replace(' ', '+')}`; }}
            />
          </figure>
          <div className="card-body p-5">
            <h2 className="card-title">
              {item.name}
              <div className="badge badge-secondary">{item.category}</div>
            </h2>
            <p>{item.title}</p>
            
            {/* Details Section */}
            <div className="collapse collapse-arrow bg-base-200 dark:bg-slate-800 my-2">
              <input type="checkbox" defaultChecked/> 
              <div className="collapse-title text-md font-medium">
                Plan Details
              </div>
              <div className="collapse-content"> 
                <div className="flex flex-wrap gap-2 text-sm">
                    <span className="font-semibold">Duration:</span> {item.duration}
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                    <span className="font-semibold text-sm">Equipment:</span>
                    {item.equipment.map((eq, index) => (
                        <span key={index} className="badge badge-outline badge-sm">{eq}</span>
                    ))}
                </div>
                 <div className="flex flex-wrap gap-1 mt-2">
                    <span className="font-semibold text-sm">Focus:</span>
                    {item.focusArea.map((area, index) => (
                        <span key={index} className="badge badge-info badge-sm text-white">{area}</span>
                    ))}
                </div>
              </div>
            </div>

            {/* Exercises Section */}
            <div className="collapse collapse-arrow bg-base-200 dark:bg-slate-800">
              <input type="checkbox" /> 
              <div className="collapse-title text-md font-medium">
                Exercises
              </div>
              <div className="collapse-content"> 
                <ul className="list-disc pl-5 text-sm">
                  {item.exercises.map((ex, index) => (
                    <li key={index}>
                      <strong>{ex.name}:</strong> {ex.reps || ex.duration}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card-actions justify-end mt-4">
              <div className=" cursor-pointer px-3 py-2 rounded-full border-[2px] hover:bg-pink-500 hover:text-white duration-200">
                Start Workout
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;

// import React from "react";

// function Cards({ item }) {
//   return (
//     <>
//       <div className="mt-4 my-3 p-3">
//         <div className="card w-92 bg-base-100 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border">
//           <figure>
//             <img src={item.image} alt="Shoes" />
//           </figure>
//           <div className="card-body">
//             <h2 className="card-title">
//               {item.name}
//               <div className="badge badge-secondary">{item.category}</div>
//             </h2>
//             <p>{item.title}</p>
//             <div className="card-actions justify-between">
//               <div className="badge badge-outline">${item.price}</div>
//               <div className=" cursor-pointer px-2 py-1 rounded-full border-[2px] hover:bg-pink-500 hover:text-white duration-200">
//                 Buy Now
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Cards;
