import { useContext } from "react";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import NavBar from "./components/NavBar";
import { ThemeDataContext } from "./context/ThemeContext";
import CollectionPage from "./pages/CollectionPage";
import HomePage from "./pages/HomePage";
import Pagging from "./components/Pagging";


const App = () => {
  const { theme } = useContext(ThemeDataContext);

  return (
    <div
      data-theme={theme}
      className={`group min-h-screen w-full transition-colors ${
        theme === "dark"
          ? "bg-slate-950 text-white"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>
      {/* <Pagging/> */}
      <ToastContainer theme={theme} />
    </div>
  );
}

export default App
