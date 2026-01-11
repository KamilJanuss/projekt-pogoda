import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Cloud, CloudRain, Sun, Snowflake, CloudLightning, Wind } from 'lucide-react';
import { miastaDane } from '../data/dane';

export const SzczegolyMiasta = () => {
  const { id } = useParams();
  const miasto = miastaDane.find(m => m.id === parseInt(id));
  const jednostka = useSelector(state => state.pogoda.jednostka);

  const pokazTemp = (temp) => {
    if (jednostka === 'F') return (temp * 1.8 + 32).toFixed(1) + '°F';
    if (jednostka === 'K') return (temp + 273.15).toFixed(1) + ' K';
    return temp + '°C';
  };

  const getIcon = (opis, size = 24) => {
    const desc = opis.toLowerCase();
    if (desc.includes('słonecznie') || desc.includes('upał') || desc.includes('słońce')) return <Sun color="#FDB813" size={size} />;
    if (desc.includes('deszcz') || desc.includes('mżawka')) return <CloudRain color="#42a5f5" size={size} />;
    if (desc.includes('śnieg')) return <Snowflake color="#fff" size={size} />;
    if (desc.includes('chmury') || desc.includes('pochmurno')) return <Cloud color="#90a4ae" size={size} />;
    if (desc.includes('burza')) return <CloudLightning color="#ffeb3b" size={size} />;
    return <Wind color="#fff" size={size} />;
  };

  if (!miasto) return <div className="app-container">Nie znaleziono miasta</div>;

  return (
    <div className="app-container details-container">
        <Link to="/" className="back-link">&larr; Wróć do listy</Link>
        
        <div className="weather-details-card">
            <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
              <h1 style={{margin: 0}}>{miasto.nazwa}</h1>
              {getIcon(miasto.opis, 48)}
            </div>
            
            <p className="city-desc" style={{justifyContent: 'flex-start', marginBottom: '30px'}}>
               {miasto.opis}
            </p>
            
            <div style={{fontSize: '4rem', fontWeight: 'bold', color: '#bb86fc'}}>
                {pokazTemp(miasto.temp)}
            </div>

            <div className="details-grid">
                <div className="detail-item">
                    <span className="detail-label">Wiatr</span>
                    <span className="detail-value">{miasto.wiatr} km/h</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Kierunek</span>
                    <span className="detail-value">{miasto.kierunekWiatru}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Zachmurzenie</span>
                    <span className="detail-value">{miasto.zachmurzenie}%</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Opady ({miasto.opady.rodzaj})</span>
                    <span className="detail-value">{miasto.opady.ilosc} mm</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Szansa opadów</span>
                    <span className="detail-value">{miasto.opady.szansa}%</span>
                </div>
            </div>
        </div>

        <h3 style={{fontWeight: 300, marginBottom: '20px'}}>Prognoza na 5 dni</h3>
        <div className="forecast-container">
            {miasto.prognoza.map((dzien, idx) => (
                <div key={idx} className="forecast-item">
                    <strong style={{display: 'block', marginBottom: '10px'}}>{dzien.dzien}</strong>
                    <div style={{margin: '10px auto', display: 'flex', justifyContent: 'center'}}>
                      {getIcon(dzien.opis, 32)}
                    </div>
                    <div style={{fontSize: '1.5rem', margin: '10px 0', color: '#bb86fc'}}>
                        {pokazTemp(dzien.temp)}
                    </div>
                    <div style={{color: '#b3b3b3'}}>{dzien.opis}</div>
                </div>
            ))}
        </div>
    </div>
  );
};