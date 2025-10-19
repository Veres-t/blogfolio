// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import Allposts from './components/common/Pages/Allposts';
import SignUp from './components/common/Pages/SignUp';
import Template from './components/common/Pages/Template';
import PostPage from './components/common/Pages/PostPage';
import SignIn from './components/common/Pages/SignIn';
import Success from './components/common/Pages/Success';


const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Template />} />
        <Route path="/allposts" element={<Allposts/>} />
        <Route path="/post/:id" element={<PostPage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </Router>
  );
};

export default App;
