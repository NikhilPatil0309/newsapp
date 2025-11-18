import './App.css';

import React, { useState} from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar';


const App = ()=> {
  const pageSize = 15;
  const [progress, setProgress] = useState(0)
  const apiKey = process.env.REACT_APP_NEWS_API
    return (
      <div>
        <Router>
          <LoadingBar height= {3} color="#cc1b1bff" progress={progress} />
          <Navbar/>
          <Routes>
            <Route path="/" element={<Navigate to="/general" />} />
            <Route exact path="/general" element={<News setProgress={setProgress} apiKey = {apiKey}  key="general" pageSize={pageSize} category="general" />} ></Route>
            <Route exact path="/technology" element={<News setProgress={setProgress} apiKey = {apiKey}  key="technology" pageSize={pageSize} category="technology" />} ></Route>
            <Route exact path="/science" element={<News setProgress={setProgress} apiKey = {apiKey}  key="science" pageSize={pageSize} category="science" />} ></Route>
            <Route exact path="/sports" element={<News setProgress={setProgress} apiKey = {apiKey}  key="sports" pageSize={pageSize} category="sports" />} ></Route>
            <Route exact path="/health" element={<News setProgress={setProgress} apiKey = {apiKey}  key="health" pageSize={pageSize} category="health" />} ></Route>
            <Route exact path="/entertainment" element={<News setProgress={setProgress} apiKey = {apiKey}  key="entertainment" pageSize={pageSize} category="entertainment" />} ></Route>
            <Route exact path="/business" element={<News setProgress={setProgress} apiKey = {apiKey}  key="business" pageSize={pageSize} category="business" />} ></Route>
          </Routes>
        </Router>
      </div>
    )
}
export default App

