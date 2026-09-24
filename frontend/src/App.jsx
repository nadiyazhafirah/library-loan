import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import CreateLoan from "./pages/CreateLoan.jsx";
import EditLoan from "./pages/EditLoan.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/peminjaman/create" element={<CreateLoan />} />
        <Route path="/peminjaman/:id/edit" element={<EditLoan />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

// import { BrowserRouter, Route, Routes } from "react-router";
// import HomePage from './pages/HomePage';
// import AboutPage from "./pages/ProfilPage";
// import ProfilPage from "./pages/ProfilPage";
// import Navbar from "./components/Navbar"


// function App() {
//   return (
//     <div>
//       <Navbar/>
// <BrowserRouter>
//   <Routes>
//       <Route path="/" element={ <HomePage/> }/>
//       <Route path="/about" element={ <AboutPage/> }/>
//       <Route path="/profil" element={ <ProfilPage/> }/>
//   </Routes>
// </BrowserRouter>
// </div>
//   );
// }

// export default App;
