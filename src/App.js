import logo from './logo.svg';
import './App.css';
import Header from './components/header//header';
import ApiPage from './pages/api/api';
import HomePage from './pages/home-page/home-page';
import DetailPage from './pages/detail/detail';
import { Routes, Route} from 'react-router-dom'
import BasketPage from './pages/basket/basket';
import Header2 from './components/header2/header2';


function App() {
  return (
    <div className="App">
      <Header2/>
      <Routes>
        <Route path='/' element={ <HomePage/>}/>
        <Route path='/detail/:id' element={<DetailPage/>}/>
        <Route path='/basket' element={<BasketPage/>}/>
      </Routes>
      {/* <Header/>
      <ApiPage/> */}
    </div>
  );
}

export default App;
