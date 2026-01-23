// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";
// import Home from "./pages/Home";
// import BusinessPortfolio from "./pages/BusinessPortfolio";
// import Sidebar from "./components/Sidebar";
// import InventoryPage from "./pages/InventoryPage";
// import ShopPage from "./pages/ShopPage";
// import AddExpense from "./components/AddExpense";
// import ExpenseReport from "./components/ExpenseReport";
// import BillingPage from "./pages/BillingPage";

// import "./App.css";

// const OwnerRoute = ({ children }) => {
//   return localStorage.getItem("role") === "OWNER"
//     ? children
//     : <Navigate to="/home" />;
// };

// // Generic protected route (any logged-in role)
// const ProtectedRoute = ({ children }) => {
//   const role = localStorage.getItem("role");
//   return role === "ADMIN" || role === "OWNER" || role === "STAFF"
//     ? children
//     : <Navigate to="/" />;
// };

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Auth pages - NO SIDEBAR */}
//         <Route path="/" element={<Login />} />
//         <Route path="/register" element={<Register />} />

//         {/* Protected pages - WITH SIDEBAR */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <Dashboard />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/home"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <Home />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/business-portfolio"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <OwnerRoute>
//                   <BusinessPortfolio />
//                 </OwnerRoute>
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/inventory"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <InventoryPage />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/shoppage"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <ShopPage />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//           <Route
//           path="/addexpense"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <AddExpense />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/expensereport"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <ExpenseReport />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//           <Route
//           path="/billingpage"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <BillingPage />
//               </div>
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

//----------------------------------------------------------------

// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { ToastContainer } from 'react-toastify'; // 👈 NEW IMPORT
// import 'react-toastify/dist/ReactToastify.css'; // 👈 NEW IMPORT
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";
// import Home from "./pages/Home";
// import BusinessPortfolio from "./pages/BusinessPortfolio";
// import Sidebar from "./components/Sidebar";
// import InventoryPage from "./pages/InventoryPage";
// import ShopPage from "./pages/ShopPage";
// import AddExpense from "./components/AddExpense";
// import ExpenseReport from "./components/ExpenseReport";
// import BillingPage from "./pages/BillingPage";
// import ErrorBoundary from "./components/ErrorBoundary"; 

// import "./App.css";

// const OwnerRoute = ({ children }) => {
//   return localStorage.getItem("role") === "OWNER"
//     ? children
//     : <Navigate to="/home" />;
// };

// // Generic protected route (any logged-in role)
// const ProtectedRoute = ({ children }) => {
//   const role = localStorage.getItem("role");
//   return role === "ADMIN" || role === "OWNER" || role === "STAFF"
//     ? children
//     : <Navigate to="/" />;
// };

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Auth pages - NO SIDEBAR */}
//         <Route path="/" element={<Login />} />
//         <Route path="/register" element={<Register />} />

//         {/* Protected pages - WITH SIDEBAR */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <Dashboard />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/home"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <Home />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/business-portfolio"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <OwnerRoute>
//                   <BusinessPortfolio />
//                 </OwnerRoute>
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/inventory"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <InventoryPage />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/shoppage"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <ShopPage />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/addexpense"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <AddExpense />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/expensereport"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <ExpenseReport />
//               </div>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/billingpage"
//           element={
//             <ProtectedRoute>
//               <div className="page-container">
//                 <Sidebar />
//                 <BillingPage />
//               </div>
//             </ProtectedRoute>
//           }
//         />
//       </Routes>

//       {/* 👈 GLOBAL TOAST CONTAINER - ADDED HERE */}
//       <ToastContainer
//         position="top-right"
//         autoClose={4000}
//         hideProgressBar={false}
//         newestOnTop={false}
//         closeOnClick
//         rtl={false}
//         pauseOnFocusLoss
//         draggable
//         pauseOnHover
//         theme="light"
//       />
//     </BrowserRouter>
//   );
// }

// export default App;


//-------------------------------------
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ErrorBoundary from "./components/ErrorBoundary";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import BusinessPortfolio from "./pages/BusinessPortfolio";
import Sidebar from "./components/Sidebar";
import InventoryPage from "./pages/InventoryPage";
import ShopPage from "./pages/ShopPage";
import AddExpense from "./components/AddExpense";
import ExpenseReport from "./components/ExpenseReport";
import BillingPage from "./pages/BillingPage";
import "./App.css";

const OwnerRoute = ({ children }) => {
  return localStorage.getItem("role") === "OWNER"
    ? children
    : <Navigate to="/home" />;
};

const ProtectedRoute = ({ children }) => {
  const role = localStorage.getItem("role");
  return (role === "ADMIN" || role === "OWNER" || role === "STAFF")
    ? children
    : <Navigate to="/" />;
};

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          {/* Auth pages - NO ErrorBoundary */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected pages WITH ErrorBoundary */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <div className="page-container">
                  <Sidebar />
                  <ErrorBoundary>
                    <Dashboard />
                  </ErrorBoundary>
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <div className="page-container">
                  <Sidebar />
                  <ErrorBoundary>
                    <Home />
                  </ErrorBoundary>
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="/business-portfolio"
            element={
              <ProtectedRoute>
                <div className="page-container">
                  <Sidebar />
                  <OwnerRoute>
                    <ErrorBoundary>
                      <BusinessPortfolio />
                    </ErrorBoundary>
                  </OwnerRoute>
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="/inventory"
            element={
              <ProtectedRoute>
                <div className="page-container">
                  <Sidebar />
                  <ErrorBoundary>
                    <InventoryPage />
                  </ErrorBoundary>
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="/shoppage"
            element={
              <ProtectedRoute>
                <div className="page-container">
                  <Sidebar />
                  <ErrorBoundary>
                    <ShopPage />
                  </ErrorBoundary>
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="/addexpense"
            element={
              <ProtectedRoute>
                <div className="page-container">
                  <Sidebar />
                  <ErrorBoundary>
                    <AddExpense />
                  </ErrorBoundary>
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="/expensereport"
            element={
              <ProtectedRoute>
                <div className="page-container">
                  <Sidebar />
                  <ErrorBoundary>
                    <ExpenseReport />
                  </ErrorBoundary>
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="/billingpage"
            element={
              <ProtectedRoute>
                <div className="page-container">
                  <Sidebar />
                  <ErrorBoundary>
                    <BillingPage />
                  </ErrorBoundary>
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>

        <ToastContainer
          position="top-right"
          autoClose={4000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
