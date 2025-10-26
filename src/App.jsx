import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./home/Home";
import Workouts from "./Workouts/Workouts";
// import Home from "./Home";
// import Workouts from "./Workouts/Workouts"; // Updated import

function App() {
  return (
    <>
      <div className="dark:bg-slate-900 dark:text-white">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/workouts" element={<Workouts/>} /> {/* Updated Route */}
        </Routes>
      </div>
    </>
  );
}

export default App;


// import React from "react";
// import Home from "./home/Home";
// import { Navigate, Route, Routes } from "react-router-dom";
// import Courses from "./courses/Courses";
// // import Signup from "./components/Signup";
// // import { Toaster } from "react-hot-toast";
// // import { useAuth } from "./context/AuthProvider";

// function App() {
//   // const [authUser, setAuthUser] = useAuth();
//   // console.log(authUser);
//   return (
//     <>
//       <div className="dark:bg-slate-900 dark:text-white">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/course"  element= {<Courses/>}/>
//           {/* <Route
//             path="/course"
//             element={authUser ? <Courses /> : <Navigate to="/signup" />}
//           /> */}
//           {/* <Route path="/signup" element={<Signup />} /> */}
//         </Routes>
//         {/* <Toaster /> */}
//       </div>
//     </>
//   );
// }

// export default App;
