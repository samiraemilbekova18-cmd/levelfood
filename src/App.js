import logo from './logo.svg';
import './App.css';
import Header from './components/header//header';
import ApiPage from './pages/api/api';
import HomePage from './pages/home-page/home-page';
import DetailPage from './pages/detail/detail';
import { Routes, Route} from 'react-router-dom'
import BasketPage from './pages/basket/basket';
import Header2 from './components/header2/header2';
import { useState } from 'react';


function App() {

  const [card, setCard ] = useState([])

  function AddToCard(item, count) {
    const order = card.find(i => i.id === item.id)
    if (order) {
      setCard(card.map(i => i.id === item.id ? {...i, count: i.count + count} : i))
    } else {
      setCard([...card, {...item, count: count}])
    }
    console.log(card)
  }

  function DeleteCard( id ) {
    setCard(card.filter(i => i.id !== id))
  }


  
  return (
    <div className="App">
      <Header2/>
      <Routes>
        <Route path='/' element={ <HomePage/>}/>
        <Route path='/detail/:id' element={<DetailPage add={AddToCard} />}/>
        <Route path='/basket' element={<BasketPage basket={card} DeleteCard={DeleteCard}/>}/>
      </Routes>
      {/* <Header/>
      <ApiPage/> */}
    </div>
  );
}

export default App;
