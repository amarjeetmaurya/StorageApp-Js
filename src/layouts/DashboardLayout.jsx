// import { useState } from "react";
// import { Link, Outlet } from "react-router-dom";
// import { logout } from "../utils/auth";

// export default function DashboardLayout() {
//   const [open, setOpen] = useState(false);

//   function handleLogout() {
//     logout();
//     window.location.href = "/";
//   }

//   return (
//     <div className="min-h-screen flex flex-col bg-gray-100">
//       {/* Header */}
//       <header className="flex items-center justify-between bg-white border-b px-6 py-4 shadow-sm">
//         {/* Left side: App name + nav */}
//         <div className="flex items-center gap-8">
//           <h1 className="text-xl font-semibold text-gray-800">MyApp</h1>
//           <nav className="flex gap-6 text-sm font-medium text-gray-600">
//             <Link to="/dashboard" className="hover:text-blue-600 transition">
//               Home
//             </Link>
//             <Link to="/dashboard/profile" className="hover:text-blue-600 transition">
//               Profile
//             </Link>
//           </nav>
//         </div>

//         {/* Right side: profile circle */}
//         <div className="relative">
//           <button
//             onClick={() => setOpen(!open)}
//             className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 font-bold hover:bg-gray-400 transition"
//           >
//             A {/* initial or avatar */}
//           </button>

//           {/* Dropdown */}
//           {open && (
//             <div className="absolute right-0 mt-2 w-56 pb-2 bg-white border rounded-lg shadow-lg overflow-hidden">
//               <div className="px-4 py-3 border-b">
//                 <p className="text-sm font-semibold text-gray-800">Amarjeet</p>
//                 <p className="text-xs text-gray-500">amarjeet@gmail.com</p>
//               </div>
//               <Link
//                 to="/dashboard/settings"
//                 className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//               >
//                 Settings
//               </Link>
//               <Link
//                 to="/dashboard/account"
//                 className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//               >
//                 Account
//               </Link>
//               <button
//                 onClick={handleLogout}
//                 className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
//               >
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </header>

//       {/* Main content */}
//       <main className="flex-1 p-8">
//         <Outlet />
//       </main>
//     </div>
//   );
// }


// DashboardLayout.jsx  
import DirectoryHeader from "../components/DirectoryHeader";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div className="flex h-screen">
      <div className="flex flex-col flex-1">
        <DirectoryHeader/>
        {/* <Topbar /> */}
        {/* <main className="p-4 flex-1 overflow-y-auto"> */}
          <Outlet /> {/* child route content */}
        {/* </main> */}
      </div>
    </div>
  );
}
