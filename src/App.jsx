import './App.css';
import Header from './components/Header/Header'; // проверьте путь, чтобы он совпадал с вашими папками
import Main from './components/Main/Main.jsx';
import PopUser from './components/Popups/PopUser/PopUser';
import PopNewCard from './components/Popups/PopNewCard/PopNewCard';
import PopBrowse from './components/Popups/PopBrowse/PopBrowse';

function App() {
  return (
    <div className="wrapper">
      <PopUser />
      <PopNewCard />
      <PopBrowse />

      <Header />
      <Main />
    </div>
  );
}

export default App;