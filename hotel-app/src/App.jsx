import { useEffect, useState } from 'react';
import './App.css';
import '../public/hotels.json'
function App() {
  const [hotels, setHotels] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/hotels.json')
      .then((res) => res.json())
      .then((data) => {
        if (data.hotels) {
          setHotels(data.hotels);
        } else {
          setHotels(data);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  const filtered = hotels.filter((item) => {
    const title = (item.name || item.title || '').toLowerCase();
    return title.includes(search.toLowerCase());
  });

  return (
    <div>
      <div className="navbar">
        <h2>Hotels App</h2>
        <input
          type="text"
          placeholder="Qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="container">
        <div className="hotels-list">
          {filtered.map((hotel, index) => (
            <div className="card" key={hotel.id || index}>
              <img
                src={
                  hotel.image ||
                  hotel.img ||
                  'https://unsplash.com'
                }
                alt="hotel"
              />
              <div className="card-body">
                <h3>{hotel.name || hotel.title || 'Mehmonxona'}</h3>
                <p>{hotel.city || hotel.location || "O'zbekiston"}</p>
                <p>{hotel.description || hotel.desc || 'Qulay va shinam xonalar'}</p>

                <div className="card-bottom">
                  <span className="price">${hotel.price || 100} / kun</span>
                  <button onClick={() => alert('Band qilindi!')}>Tanlash</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
