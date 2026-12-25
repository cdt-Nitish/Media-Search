import React from 'react'
import { fetchGIF, fetchPhotos, fetchVideos } from './api/mediaApi'
import SearchBar from './components/SearchBar';
import Tabs from './components/Tabs';
import ResultGrid from './components/ResultGrid';
import {Routes, Route} from 'react-router-dom'
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import NavBar from  './components/NavBar'
import { ToastContainer, toast } from "react-toastify";


const App = () => {
  return (
    <div className="h-full text-white w-full bg-gray-900">
      <NavBar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>

      <ToastContainer/>
    </div>
  );
}

export default App
