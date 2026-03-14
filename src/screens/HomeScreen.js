import React, { useState, useRef, useCallback } from 'react';
import { icons } from '../data';
import tabBarBack from '../assets/icons/tab_bar/back.png';
import tabBarSubtract from '../assets/icons/tab_bar/Subtract.png';
import tabBarButton from '../assets/icons/tab_bar/button.png';
import tabBarMap from '../assets/icons/tab_bar/Map.png';
import tabBarList from '../assets/icons/tab_bar/List.png';
import './HomeScreen.css';

const imgBgPhoto        = 'https://www.figma.com/api/mcp/asset/4d0d433c-656e-4da7-8f3c-51b069a9c7b4';
const imgEllipse5       = 'https://www.figma.com/api/mcp/asset/1c354076-95eb-477b-a5c4-10034c82e087';
const imgEllipse3       = 'https://www.figma.com/api/mcp/asset/e33140f5-914d-413b-9a08-ed47c40624ed';
const imgEllipse4       = 'https://www.figma.com/api/mcp/asset/b7e0ca18-bfea-47fa-a2fd-57c0dd9acefa';
const imgEllipse6       = 'https://www.figma.com/api/mcp/asset/e14e728e-607e-423a-813d-6802bb2bd813';
const imgEllipse7       = 'https://www.figma.com/api/mcp/asset/af0e921f-5615-4c40-97b1-9d7f12afb2c2';
const imgEllipse8       = 'https://www.figma.com/api/mcp/asset/0ecb4bac-4a60-49e3-8315-6e6c0a58989d';
const imgHouse43        = 'https://www.figma.com/api/mcp/asset/4e392219-b260-4d81-a035-35bda4f93881';
const imgRectangle      = 'https://www.figma.com/api/mcp/asset/c33844fe-cb01-4c6c-bc53-b25cfb361b0c';
const imgSeparator      = 'https://www.figma.com/api/mcp/asset/6cbac394-756b-4eab-bd21-fff9648b1df4';
const imgUnderline      = 'https://www.figma.com/api/mcp/asset/22ed30f8-ad5e-4eca-9acf-590ea2645d5a';
const imgHomeIndicator  = 'https://www.figma.com/api/mcp/asset/39e1fb74-6c9d-436b-b066-a35f140aeb0e';
const imgHomeIndicator1 = 'https://www.figma.com/api/mcp/asset/ea167765-d44b-4069-905a-1c3c6e1de6b9';
const imgHomeIndicator2 = 'https://www.figma.com/api/mcp/asset/b9cece68-1459-46c3-ac24-12a26e167050';
const imgIconMobileSignal = 'https://www.figma.com/api/mcp/asset/25214c76-1240-48bc-a08c-ec711c8a5092';
const imgWifi           = 'https://www.figma.com/api/mcp/asset/e775692a-3f04-417a-aae9-277b7a502aba';
const imgBatteryOutline = 'https://www.figma.com/api/mcp/asset/5cee1c61-e752-412a-a598-69c8fa904696';
const imgBatteryFill    = 'https://www.figma.com/api/mcp/asset/0938c1de-8f9a-4152-a69f-cd6ec0a5c4ff';
const imgBatteryEnd     = 'https://www.figma.com/api/mcp/asset/07d2c3ec-363c-4779-a614-bae193456ff4';
const imgWidgets        = 'https://www.figma.com/api/mcp/asset/d85a13e4-b530-4f7e-b57c-d056008a81e3';
const imgUvIndex        = 'https://www.figma.com/api/mcp/asset/cc38774a-603a-4f3a-8f34-a1f871f4eed7';
const imgSunrise        = 'https://www.figma.com/api/mcp/asset/93c410db-9b22-4e27-8896-fdf12ef909f8';
const imgWind           = 'https://www.figma.com/api/mcp/asset/88a49c25-e481-48d2-af00-0233f40dd1a4';
const imgRainfall       = 'https://www.figma.com/api/mcp/asset/12641fd8-a2c5-48c9-ad68-d309520d43cc';
const imgFeelsLike      = 'https://www.figma.com/api/mcp/asset/fcbc7a30-3b79-4fd5-8077-b0bc82843a11';
const imgHumidity       = 'https://www.figma.com/api/mcp/asset/92c6974f-a599-46c9-89b9-7cc669c9ec8e';
const imgVisibility     = 'https://www.figma.com/api/mcp/asset/671506d3-f46f-4607-bd60-d4fdcb3a20eb';
const imgPressure       = 'https://www.figma.com/api/mcp/asset/3f60e378-3cbd-4dd8-9abc-1ed4de4272ea';

const HOME_TOP = 519;
const OPEN_TOP = 142;

function Skeleton({ width, height, style }) {
  return <div className="skeleton" style={{ width, height, borderRadius: 8, ...style }} />;
}

function StatusBar({ timeStr }) {
  return (
    <div className="status-bar">
      <span className="status-time">{timeStr}</span>
      <div className="status-icons">
        <img src={imgIconMobileSignal} alt="" style={{ height: 12 }} />
        <img src={imgWifi} alt="" style={{ height: 12 }} />
        <div className="battery-wrap">
          <img src={imgBatteryOutline} alt="" className="battery-outline" />
          <img src={imgBatteryFill}    alt="" className="battery-fill" />
          <img src={imgBatteryEnd}     alt="" className="battery-end" />
        </div>
      </div>
    </div>
  );
}

export default function HomeScreen({ data, loading, error, onRetry, onOpenSearch, onOpenDetails }) {
  const [forecastTab, setForecastTab] = useState('hourly');
  const [modalTop, setModalTop]       = useState(HOME_TOP);
  const [dragging, setDragging]       = useState(false);
  const drag = useRef(null);
  const modalRef = useRef(null);
  const modalTopRef = useRef(HOME_TOP);

  const city   = data?.city;
  const hourly = data?.hourlyForecast ?? [];
  const weekly = data?.weeklyForecast ?? [];

  const timeStr = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', hour12: false,
  });

  const progress = Math.min(Math.max((HOME_TOP - modalTop) / (HOME_TOP - OPEN_TOP), 0), 1);

  const handlePointerDown = useCallback((e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      startY:    e.clientY,
      startTop:  modalTopRef.current,
      startTime: Date.now(),
    };
    setDragging(true);
  }, []);

  const handlePointerMove = useCallback((e) => {
    if (!drag.current) return;
    const dy     = e.clientY - drag.current.startY;
    const newTop = Math.min(Math.max(drag.current.startTop + dy, OPEN_TOP), HOME_TOP);
    modalTopRef.current = newTop;
    setModalTop(newTop);
  }, []);

  const handlePointerUp = useCallback((e) => {
    if (!drag.current) return;
    const elapsed  = Date.now() - drag.current.startTime;
    const dy       = drag.current.startY - e.clientY;
    const velocity = dy / Math.max(elapsed, 1);
    const curTop   = modalTopRef.current;

    drag.current = null;
    setDragging(false);

    const midpoint = (HOME_TOP + OPEN_TOP) / 2;
    if (velocity > 0.3 || curTop < midpoint) {
      modalTopRef.current = OPEN_TOP;
      setModalTop(OPEN_TOP);
      onOpenDetails();
    } else {
      modalTopRef.current = HOME_TOP;
      setModalTop(HOME_TOP);
    }
  }, []);

  const handlePointerCancel = useCallback(() => {
    if (!drag.current) return;
    drag.current = null;
    setDragging(false);
    modalTopRef.current = HOME_TOP;
    setModalTop(HOME_TOP);
  }, []);

  if (error) {
    return (
      <div className="home-screen home-error">
        <img src={imgBgPhoto} alt="" className="home-bg" />
        <div className="home-bg-overlay" />
        <div className="error-box">
          <p className="error-msg">{error}</p>
          <button className="retry-btn" onClick={onRetry}>Try again</button>
        </div>
      </div>
    );
  }

  const currentTop = dragging ? modalTop : HOME_TOP;

  return (
    <div className="home-screen">

      <div className="ellipse5-wrapper">
        <img src={imgEllipse5} alt="" className="ellipse5" />
      </div>

      <img src={imgBgPhoto} alt="" className="home-bg" />
      <div className="home-bg-overlay" />

      <StatusBar timeStr={timeStr} />

      <div
        className="home-hero"
        style={{ opacity: Math.max(1 - progress * 2.5, 0) }}
      >
        {loading ? (
          <>
            <Skeleton width={120} height={34} style={{ marginBottom: 8 }} />
            <Skeleton width={130} height={70} style={{ marginBottom: 16 }} />
            <Skeleton width={100} height={20} />
            <Skeleton width={110} height={20} style={{ marginTop: 4 }} />
          </>
        ) : (
          <>
            <h1 className="city-name">{city.name}</h1>
            <div className="hero-temp">{city.temp}°</div>
            <div className="hero-condition-row">
              <span className="condition-label">{city.condition}</span>
              <span className="high-low">H:{city.high}°&nbsp;&nbsp;&nbsp;L:{city.low}°</span>
            </div>
          </>
        )}
      </div>

      <div
        className="hero-compact"
        style={{ opacity: Math.min(progress * 3, 1) }}
      >
        {!loading && city && (
          <>
            <h1 className="city-name city-name--compact">{city.name}</h1>
            <div className="hero-compact-sub">
              <span className="hero-compact-temp">{city.temp}°</span>
              <span className="hero-compact-pipe"> | </span>
              <span className="hero-compact-cond">{city.condition}</span>
            </div>
          </>
        )}
      </div>

      <div
        className="hero-icon-wrapper"
        style={{ opacity: Math.max(1 - progress * 2.5, 0), pointerEvents: 'none' }}
      >
        {loading
          ? <Skeleton width={390} height={390} style={{ borderRadius: 0 }} />
          : <img src={imgHouse43} alt="" className="hero-icon" />
        }
      </div>

      <div
        ref={modalRef}
        className="forecast-card"
        style={{
          top:        currentTop,
          height:     `calc(100% - ${currentTop}px)`,
          transition: dragging ? 'none' : 'top 0.42s cubic-bezier(0.32,0.72,0,1), height 0.42s cubic-bezier(0.32,0.72,0,1)',
        }}
      >
        <div
          className="drag-handle"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        />
        <div className="modal-ellipse3-wrapper">
          <img src={imgEllipse3} alt="" className="modal-ellipse3" />
        </div>
        <div className="modal-ellipse4-wrapper">
          <img src={imgEllipse4} alt="" className="modal-ellipse4" />
        </div>

        <img
          src={progress > 0.5 ? imgHomeIndicator2 : imgHomeIndicator1}
          alt=""
          className="modal-pill"
        />

        <div className="sub-modal">
          <img src={imgRectangle} alt="" className="sub-modal-bg" />

          <div className="submodal-ellipse6-wrapper">
            <img src={imgEllipse6} alt="" className="submodal-ellipse6" />
          </div>
          <div className="submodal-ellipse7-wrapper">
            <img src={imgEllipse7} alt="" className="submodal-ellipse7" />
          </div>
          <div className="submodal-ellipse8-wrapper">
            <img src={imgEllipse8} alt="" className="submodal-ellipse8" />
          </div>

          <div className="forecast-tabs">
            <button
              className={`forecast-tab forecast-tab--left ${forecastTab === 'hourly' ? 'active' : ''}`}
              onClick={() => setForecastTab('hourly')}
            >
              Hourly Forecast
            </button>
            <button
              className={`forecast-tab forecast-tab--right ${forecastTab === 'weekly' ? 'active' : ''}`}
              onClick={() => setForecastTab('weekly')}
            >
              Weekly Forecast
            </button>
            <div className="tab-separator">
              <img src={imgSeparator} alt="" style={{ position: 'absolute', inset: '-1px 0', width: '100%', height: 'calc(100% + 2px)' }} />
            </div>
            <div className="tab-underline">
              <div style={{ position: 'absolute', inset: '-3px 0 0 0' }}>
                <img src={imgUnderline} alt="" style={{ display: 'block', width: '100%', height: '100%' }} />
              </div>
            </div>
          </div>

          <div className="forecast-area">
            <div
              className="forecast-scroll"
              style={{
                transform:  `translateX(${forecastTab === 'weekly' ? '-370px' : '0'})`,
                transition: 'transform 0.3s ease',
              }}
            >
              <div className="forecast-panel">
                {loading
                  ? Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="forecast-item">
                        <Skeleton width={36} height={14} />
                        <Skeleton width={32} height={32} style={{ borderRadius: '50%' }} />
                        <Skeleton width={28} height={20} />
                      </div>
                    ))
                  : hourly.map((item, i) => (
                      <div key={i} className={`forecast-item ${item.active ? 'active' : ''}`}>
                        <span className="forecast-time">{item.time}</span>
                        <div className="forecast-icon-wrap">
                          <img src={icons.small[item.icon]} alt="" className="forecast-icon" />
                          {item.precip != null && (
                            <span className="forecast-precip">{item.precip}%</span>
                          )}
                        </div>
                        <span className="forecast-temp">{item.temp}°</span>
                      </div>
                    ))
                }
              </div>
              <div className="forecast-panel">
                {loading
                  ? Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="forecast-item">
                        <Skeleton width={36} height={14} />
                        <Skeleton width={32} height={32} style={{ borderRadius: '50%' }} />
                        <Skeleton width={28} height={20} />
                      </div>
                    ))
                  : weekly.map((item, i) => (
                      <div key={i} className={`forecast-item ${item.active ? 'active' : ''}`}>
                        <span className="forecast-time">{item.day}</span>
                        <div className="forecast-icon-wrap">
                          <img src={icons.small[item.icon]} alt="" className="forecast-icon" />
                          {item.precip != null && (
                            <span className="forecast-precip">{item.precip}%</span>
                          )}
                        </div>
                        <span className="forecast-temp">{item.temp}°</span>
                      </div>
                    ))
                }
              </div>
            </div>
          </div>
        </div>

        <div className="medium-widget">
          <img src={imgWidgets} alt="" className="medium-widget-img" />
        </div>

        <div className="widgets-grid">
          <div className="widgets-row">
            <div className="widget-small"><img src={imgUvIndex}    alt="" className="widget-img" /></div>
            <div className="widget-small"><img src={imgSunrise}    alt="" className="widget-img" /></div>
          </div>
          <div className="widgets-row">
            <div className="widget-small"><img src={imgWind}       alt="" className="widget-img" /></div>
            <div className="widget-small"><img src={imgRainfall}   alt="" className="widget-img" /></div>
          </div>
          <div className="widgets-row">
            <div className="widget-small"><img src={imgFeelsLike}  alt="" className="widget-img" /></div>
            <div className="widget-small"><img src={imgHumidity}   alt="" className="widget-img" /></div>
          </div>
          <div className="widgets-row">
            <div className="widget-small"><img src={imgVisibility} alt="" className="widget-img" /></div>
            <div className="widget-small"><img src={imgPressure}   alt="" className="widget-img" /></div>
          </div>
        </div>

        <div style={{ height: 120, flexShrink: 0 }} />
      </div>

      <div
        className="tab-bar"
        style={{
          transform: `translateY(${progress * 110}px)`,
          transition: dragging ? 'none' : 'transform 0.42s cubic-bezier(0.32,0.72,0,1)',
        }}
      >
        <div className="tab-back">
          <img src={tabBarBack} alt="" className="tab-back-img" />
          <div className="tab-icons-row">
            <button className="tab-icon-btn" aria-label="Map">
              <img src={tabBarMap} alt="Map" className="tab-icon-img" />
            </button>
            <button className="tab-icon-btn" aria-label="City list">
              <img src={tabBarList} alt="List" className="tab-icon-img" />
            </button>
          </div>
        </div>
        <div className="tab-front">
          <img src={tabBarSubtract} alt="" className="tab-subtract-img" />
          <button className="tab-btn-add" onClick={onOpenSearch} aria-label="Add city">
            <img src={tabBarButton} alt="Add" className="tab-btn-img" />
          </button>
        </div>
      </div>

    </div>
  );
}
