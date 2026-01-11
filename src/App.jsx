import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { zmienJednostke } from './store/store';
import { ListaMiast } from './components/ListaMiast';
import { SzczegolyMiasta } from './components/SzczegolyMiasta';
import { Ulubione } from './components/Ulubione';

function App() {
  const dispatch = useDispatch();
  const obecnaJednostka = useSelector(state => state.pogoda.jednostka);

  return (
    <BrowserRouter>
      <div style={{ fontFamily: 'sans-serif' }}>
        <nav style={{ background: '#333', padding: '15px', color: 'white', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <Link to="/" style={{ color: 'white', marginRight: '15px', fontWeight: 'bold' }}>Start</Link>
            <Link to="/ulubione" style={{ color: 'white' }}>Ulubione</Link>
          </div>
          
          <div>
            Jednostka: 
            <select 
              value={obecnaJednostka} 
              onChange={(e) => dispatch(zmienJednostke(e.target.value))}
              style={{ marginLeft: '5px' }}
            >
              <option value="C">Celsjusz</option>
              <option value="F">Fahrenheit</option>
              <option value="K">Kelvin</option>
            </select>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<ListaMiast />} />
          <Route path="/miasto/:id" element={<SzczegolyMiasta />} />
          <Route path="/ulubione" element={<Ulubione />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;