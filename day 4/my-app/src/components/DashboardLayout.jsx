// // import { Outlet } from "react-router-dom";
// // import Navbar from "./Navbar";

// // function DashboardLayout() {
// //     return (
// //         <div>

// //             <header>
// //                 <h2>Student Workspace</h2>
// //             </header>
// //             <Navbar />

// //             <main>
// //                 <Outlet />
// //             </main>
// //         </div>
// //     )
// // }

// // export default DashboardLayout


// import { NavLink, Outlet } from "react-router-dom";

// function DahboardLayout() {
//     return (
//         <div className="flex min-h-screen bg-gray-100">

//             <div className="w-64 bg-gray-900 text-white p-5">
//                 <h1 className="text-2xl font-bold mb-8">
//                     Task Workspace
//                 </h1>

//                 <nav className="flex flex-col gap-3">

//                     <NavLink
//                         to="/"
//                         end
//                         className={({ isActive }) =>
//                             isActive
//                                 ? "bg-blue-600 p-3 rounded-lg"
//                                 : "p-3 hover:bg-gray-700 rounded-lg"
//                         }
//                     >
//                         Home
//                     </NavLink>

//                     <NavLink
//                         to="/tasks"
//                         className={({ isActive }) =>
//                             isActive
//                                 ? "bg-blue-600 p-3 rounded-lg"
//                                 : "p-3 hover:bg-gray-700 rounded-lg"
//                         }
//                     >
//                         Tasks
//                     </NavLink>

//                 </nav>
//             </div>

//             <div className="flex-1 p-8">
//                 <Outlet />
//             </div>

//         </div>
//     );
// }

// export default Layout;