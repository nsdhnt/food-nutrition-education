import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import './App.css';
import Home from './pages/Home/Home';
import SelectStage from './pages/SelectStage/selectStage';
import TakeOrder from './pages/takeOrder/takeOrder';
import Serving from './pages/Serving/serving';
import ServingResult from './pages/ServingResult/servingResult';

function App() {
  // APIのURL
  // const url = "https://calories.jp/api/search?q=さんま&lang=ja&limit=5";
  const url = "https://calories.jp/api/analyze-dish?dish=親子丼&lang=ja";

  useEffect(() => {
    const getData = async () => {
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      
    }
    getData();
  }, []);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/selectStage' element={<SelectStage />} />
          <Route path='/takeOrder' element={<TakeOrder />} />
          <Route path='/serving' element={<Serving />} />
          <Route path='/servingResult' element={<ServingResult />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
