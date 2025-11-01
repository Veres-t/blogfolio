import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import Allposts from './components/common/Pages/Allposts';
import SignUp from './components/common/Pages/SignUp';
import Template from './components/common/Pages/Template';
import PostPage from './components/common/Pages/PostPage';
import SignIn from './components/common/Pages/SignIn';
import Success from './components/common/Pages/Success';
import { AppThemeProvider, useAppTheme } from './Context/ThemeContext';
import { lightTheme, darkTheme } from './components/common/ThemeSwitch';
import RegistrationConfirmation from './components/common/Pages/RegistrationConfirmation';
import SearchResultsPage from './components/common/Pages/SearchResult';


const ThemeWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { mode } = useAppTheme();
  const theme = mode === 'light' ? lightTheme : darkTheme;

  return <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>;
};

const AppRoutes: React.FC = () => (
  <Router>
    <Routes>
    <Route path="/searchresult" element={<SearchResultsPage />} />
      <Route path="/" element={<Template />} />
      <Route path="/allposts" element={<Allposts />} />
      <Route path="/post/:id" element={<PostPage />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/success" element={<Success />} />
       <Route
          path="/registration-confirmation"
          element={<RegistrationConfirmation />}
        />
    </Routes>
  </Router>
);


const App: React.FC = () => {
  return (
    <AppThemeProvider>
      <ThemeWrapper>
        <AppRoutes />
      </ThemeWrapper>
    </AppThemeProvider>
  );
};

export default App;
