import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Cloud, CloudRain, Sun, Snowflake, CloudLightning, Wind } from 'lucide-react';
import { miastaDane } from '../data/dane';
import { przelaczUlubione } from '../store/store';

export const ListaMiast = () => {
  const [szukaj, setSzukaj] = useState('');
  const { jednostka, ulubione } = useSelector(state => state.pogoda);
  const dispatch = useDispatch();

  const przefiltrowane = miastaDane.filter(m => 
    m.nazwa.toLowerCase().includes(szukaj.toLowerCase())
  );

  const pokazTemp = (temp) => {
    if (jednostka === 'F') return (temp * 1.8 + 32).toFixed(1) + '°F';
    if (jednostka === 'K') return (temp + 273.15).toFixed(1) + ' K';
    return temp + '°C';
  };

  const getIcon = (opis) => {
    const desc = opis.toLowerCase();
    if (desc.includes('słonecznie') || desc.includes('upał') || desc.includes('słońce')) return <Sun color="#ff9800" size={24} />;
    if (desc.includes('deszcz') || desc.includes('mżawka')) return <CloudRain color="#2196f3" size={24} />;
    if (desc.includes('śnieg')) return <Snowflake color="#00bcd4" size={24} />;
    if (desc.includes('chmury') || desc.includes('pochmurno')) return <Cloud color="#90a4ae" size={24} />;
    if (desc.includes('burza')) return <CloudLightning color="#ffeb3b" size={24} />;
    return <Wind color="#fff" size={24} />;
  };

  const getCardStyle = (opis) => {
    const desc = opis.toLowerCase();
    let color = '#bb86fc'; 

    if (desc.includes('słonecznie') || desc.includes('upał')) color = '#ff9800'; 
    else if (desc.includes('deszcz')) color = '#2196f3';
    else if (desc.includes('śnieg')) color = '#00bcd4';
    else if (desc.includes('chmury')) color = '#90a4ae';

    return {
      border: `1px solid ${color}`,
      boxShadow: `0 4px 20px ${color}20` 
    };
  };

  return (
    <div className="app-container">
      <h1>Pogodynka</h1>
      
      <div className="search-wrapper">
        <input 
          type="text" 
          className="search-input"
          placeholder="Wpisz nazwę miasta..." 
          value={szukaj}
          onChange={(e) => setSzukaj(e.target.value)}
        />
      </div>

      <div className="cities-grid">
        {przefiltrowane.map(miasto => (
          <div 
            key={miasto.id} 
            className="city-card"
            style={getCardStyle(miasto.opis)} 
          >
            <div>
                <h3>{miasto.nazwa}</h3>
                <div className="temp-huge">
                {pokazTemp(miasto.temp)}
                </div>
                <div className="city-desc">
                  {getIcon(miasto.opis)} 
                  <span style={{marginLeft: '10px'}}>{miasto.opis}</span>
                </div>
            </div>
            
            <div>
                <button 
                    className="btn-fav"
                    onClick={() => dispatch(przelaczUlubione(miasto.id))}
                    style={{borderColor: 'inherit', color: 'inherit'}}
                >
                {ulubione.includes(miasto.id) ? '★ Usuń' : '☆ Dodaj'}
                </button>
                
                <Link to={`/miasto/${miasto.id}`} className="link-details">
                    Zobacz szczegóły &rarr;
                </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};