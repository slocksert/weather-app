import React, { useState } from 'react';
import './App.css';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import DetailsScreen from './screens/DetailsScreen';
import { useWeather } from './hooks/useWeather';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [cityName, setCityName] = useState('Montreal');
  const [transitioning, setTransitioning] = useState(false);

  const { data, loading, error, refetch } = useWeather(cityName);

  function navigate(to) {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setScreen(to);
      setTransitioning(false);
    }, 180);
  }

  function handleSelectCity(name) {
    setCityName(name);
    navigate('home');
  }

  return (
    <div className="app-shell">
      <div className="phone-frame">
        <div className={`screen-container ${transitioning ? 'fade-out' : 'fade-in'}`}>
          {screen === 'home' && (
            <HomeScreen
              data={data}
              loading={loading}
              error={error}
              onRetry={refetch}
              onOpenSearch={() => navigate('search')}
              onOpenDetails={() => navigate('details')}
            />
          )}
          {screen === 'search' && (
            <SearchScreen
              onSelectCity={handleSelectCity}
              onBack={() => navigate('home')}
            />
          )}
          {screen === 'details' && (
            <DetailsScreen
              data={data}
              loading={loading}
              onBack={() => navigate('home')}
            />
          )}
        </div>
      </div>
    </div>
  );
}
