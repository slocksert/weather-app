import React, { useState } from 'react';
import { icons } from '../data';
import { fetchCurrentWeather, transformCurrentWeather } from '../services/weatherApi';
import './SearchScreen.css';

const SUGGESTED = ['Montreal', 'Toronto', 'Tokyo', 'New York', 'London', 'Paris', 'Sydney'];

export default function SearchScreen({ onSelectCity, onBack }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true);
    setSearchError(null);
    try {
      const raw = await fetchCurrentWeather(query.trim());
      const city = transformCurrentWeather(raw);
      setResults([city]);
    } catch (err) {
      setSearchError('City not found. Try another name.');
      setResults([]);
    } finally {
      setSearching(false);
    }
  }

  async function handleSuggestion(name) {
    setQuery(name);
    setSearching(true);
    setSearchError(null);
    try {
      const raw = await fetchCurrentWeather(name);
      const city = transformCurrentWeather(raw);
      setResults([city]);
    } catch {
      setSearchError('City not found.');
    } finally {
      setSearching(false);
    }
  }

  const showSuggestions = query.length === 0 && results.length === 0;

  return (
    <div className="search-screen">
      <div className="search-status-bar">
        <span className="status-time">
          {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
        </span>
        <div className="status-icons">
          <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
            <rect x="0" y="3" width="3" height="9" rx="1" fill="white" opacity="0.4"/>
            <rect x="4.5" y="2" width="3" height="10" rx="1" fill="white" opacity="0.6"/>
            <rect x="9" y="0" width="3" height="12" rx="1" fill="white" opacity="0.8"/>
            <rect x="13.5" y="0" width="3" height="12" rx="1" fill="white"/>
          </svg>
          <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
            <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="white" strokeOpacity="0.35"/>
            <rect x="2" y="2" width="16" height="8" rx="2" fill="white"/>
          </svg>
        </div>
      </div>

      <div className="search-header">
        <button className="back-btn" onClick={onBack}>
          <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
            <path d="M7 1L1 7L7 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Weather</span>
        </button>
        <button className="more-btn">
          <svg width="20" height="4" viewBox="0 0 20 4" fill="none">
            <circle cx="2" cy="2" r="2" fill="white"/>
            <circle cx="10" cy="2" r="2" fill="white"/>
            <circle cx="18" cy="2" r="2" fill="white"/>
          </svg>
        </button>
      </div>

      <form className="search-bar-wrapper" onSubmit={handleSearch}>
        <svg className="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="6.5" cy="6.5" r="5.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
          <path d="M11 11L14.5 14.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          placeholder="Search for a city or airport"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="search-input"
          autoFocus
        />
        {searching && <div className="search-spinner" />}
      </form>

      {searchError && (
        <p className="search-error-msg">{searchError}</p>
      )}

      <div className="city-list">
        {showSuggestions && (
          <>
            <p className="suggestions-label">Suggested</p>
            <div className="suggestions-chips">
              {SUGGESTED.map(name => (
                <button key={name} className="suggestion-chip" onClick={() => handleSuggestion(name)}>
                  {name}
                </button>
              ))}
            </div>
          </>
        )}

        {results.map((city, i) => (
          <button
            key={city.id}
            className="city-card"
            onClick={() => onSelectCity(city.name)}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="city-card-left">
              <div className="city-temp">{city.temp}°</div>
              <div className="city-meta">
                <span className="city-hilo">H:{city.high}° L:{city.low}°</span>
                <span className="city-full-name">{city.name}, {city.country}</span>
              </div>
            </div>
            <div className="city-card-right">
              <img src={icons.big[city.conditionKey]} alt={city.condition} className="city-icon" />
              <span className="city-condition">{city.condition}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
