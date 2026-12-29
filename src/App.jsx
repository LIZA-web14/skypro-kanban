import { useState, useEffect } from "react";
import './App.css';
import { Wrapper, Loading } from "./App.styled";
import { GlobalStyle } from "./Global.styled";
import Header from './components/Header/Header'; // проверьте путь, чтобы он совпадал с вашими папками
import Main from './components/Main/Main.jsx';
import PopUser from './components/Popups/PopUser/PopUser';
import PopNewCard from './components/Popups/PopNewCard/PopNewCard';
import PopBrowse from './components/Popups/PopBrowse/PopBrowse';
import { cardList } from "./data";



function App() {
   const [isLoading, setIsLoading] = useState(true); 
   useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Wrapper>
      <GlobalStyle />
      <PopUser />
      <PopNewCard />
      <PopBrowse />

      <Header />
      {isLoading ? (
  <Loading>Данные загружаются</Loading>
   ) : (
  <Main cards={cardList} />
  )}
    </Wrapper>
  );
}

export default App;