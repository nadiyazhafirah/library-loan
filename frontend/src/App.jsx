import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CreateLoan from "./pages/CreateLoan";
import EditLoan from "./pages/EditLoan";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 flex flex-col">
        {/* Header / Navbar */}
        <header className="bg-blue-950 text-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link to="/" className="text-xl font-bold tracking-wide hover:opacity-90">
              📚 Library Loan Management System
            </Link>
            <span className="text-xs bg-blue-700 px-3 py-1 rounded-full border border-blue-400">
              BPVP Padang
            </span>
          </div>
        </header>

        {/* Content Container */}
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/peminjaman/create" element={<CreateLoan />} />
            <Route path="/peminjaman/:id/edit" element={<EditLoan />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-4 text-center text-xs text-gray-500">
          Fullstack Developer Training &copy; 2026 BPVP Padang
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;