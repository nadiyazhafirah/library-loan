import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LaporanKaryawan from "./pages/LaporanKaryawan";
import DetailKaryawan from "./pages/DetailKaryawan";
import CreateKaryawan from "./pages/CreateKaryawan";
import EditKaryawan from "./pages/EditKaryawan";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/karyawan/create" element={<CreateKaryawan />} />
        <Route path="/karyawan/:id/edit" element={<EditKaryawan />} />
        <Route path="/karyawan/laporan" element={<LaporanKaryawan />} />
        <Route path="/karyawan/detail/:id" element={<DetailKaryawan />} />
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
