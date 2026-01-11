import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { miastaDane } from '../data/dane';

export const Ulubione = () => {
  const ulubioneIds = useSelector(state => state.pogoda.ulubione);
  const ulubioneMiasta = miastaDane.filter(m => ulubioneIds.includes(m.id));

  return (
    <div className="app-container">
        <h1>Twoje ulubione miasta</h1>
        
        {ulubioneMiasta.length === 0 ? (
          <p>Nic tu nie ma. Dodaj miasta gwiazdką na stronie głównej.</p>
        ) : (
            <ul className="favorites-list">
                {ulubioneMiasta.map(m => (
                    <li key={m.id} className="favorite-item">
                        <div>
                          <strong style={{fontSize: '1.2em'}}>{m.nazwa}</strong> {m.ikona}
                        </div>
                        <Link to={`/miasto/${m.id}`}>Zobacz &rarr;</Link>
                    </li>
                ))}
            </ul>
        )}
        
        <div style={{marginTop: '20px'}}>
          <Link to="/" style={{color: 'white'}}>← Wróć do listy</Link>
        </div>
    </div>
  );
};