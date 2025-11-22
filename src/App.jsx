import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import SinglePost from "./pages/SinglePost.jsx";
import Category from "./pages/Category.jsx";
import SearchPage from "./pages/SearchPage.jsx";

const App = () => (
  <div className="min-h-screen bg-[#0a0a0a] text-gray-100">
    <div className="fixed inset-0 -z-10 bg-gradient-to-b from-black via-[#0a0a0a] to-black opacity-90" />
    <div className="fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.15),_transparent_55%)]" />
    <Navbar />
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-0">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:slug" element={<SinglePost />} />
        <Route path="/category/:categoryName" element={<Category />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </main>
    <footer className="border-t border-white/10 py-6 text-center text-sm text-gray-400">
      <p>BlazeBlog &mdash; Crafted with  React, TailwindCSS & Strapi</p>
      <p className="mt-1 text-xs text-gray-500">
        © {new Date().getFullYear()} All rights reserved.
      </p>
    </footer>
  </div>
);

export default App;
