import React, { useState, useRef, useCallback } from 'react';
import { icons } from '../data';
import './DetailsScreen.css';

const imgEllipse5       = 'https://www.figma.com/api/mcp/asset/1c354076-95eb-477b-a5c4-10034c82e087';
const imgEllipse3       = 'https://www.figma.com/api/mcp/asset/e33140f5-914d-413b-9a08-ed47c40624ed';
const imgEllipse4       = 'https://www.figma.com/api/mcp/asset/b7e0ca18-bfea-47fa-a2fd-57c0dd9acefa';
const imgEllipse6       = 'https://www.figma.com/api/mcp/asset/e14e728e-607e-423a-813d-6802bb2bd813';
const imgEllipse7       = 'https://www.figma.com/api/mcp/asset/af0e921f-5615-4c40-97b1-9d7f12afb2c2';
const imgEllipse8       = 'https://www.figma.com/api/mcp/asset/0ecb4bac-4a60-49e3-8315-6e6c0a58989d';
const imgBgPhoto        = 'https://www.figma.com/api/mcp/asset/4d0d433c-656e-4da7-8f3c-51b069a9c7b4';
const imgHouse          = 'https://www.figma.com/api/mcp/asset/870e8fcd-2847-4d81-97db-337fb444e0e5';
const imgSeparator      = 'https://www.figma.com/api/mcp/asset/6cbac394-756b-4eab-bd21-fff9648b1df4';
const imgUnderline      = 'https://www.figma.com/api/mcp/asset/22ed30f8-ad5e-4eca-9acf-590ea2645d5a';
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

function Skeleton({ width, height, style }) {
  return <div className="det-skeleton" style={{ width, height, borderRadius: 8, ...style }} />;
}

export default function DetailsScreen({ data, loading, onBack }) {
  const [forecastTab, setForecastTab] = useState('hourly');
  const drag = useRef(null);

  const city   = data?.city;
  const hourly = data?.hourlyForecast ?? [];
  const weekly = data?.weeklyForecast ?? [];

  const timeStr = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', hour12: false,
  });

  const handlePointerDown = useCallback((e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { startY: e.clientY, startTime: Date.now() };
  }, []);

  const handlePointerUp = useCallback((e) => {
    if (!drag.current) return;
    const dy       = e.clientY - drag.current.startY;
    const elapsed  = Date.now() - drag.current.startTime;
    const velocity = dy / Math.max(elapsed, 1);
    drag.current = null;
    if (velocity > 0.3 || dy > 80) onBack();
  }, [onBack]);

  return (
    <div className="det-screen">

      <div className="det-bg-wrap">
        <img src={imgBgPhoto} alt="" className="det-bg-photo" />
        <img src={imgHouse}   alt="" className="det-bg-house" />
        <div className="det-bg-overlay" />
      </div>

      <div className="det-ellipse5">
        <img src={imgEllipse5} alt="" style={{ position: 'absolute', inset: '-56.82%', width: 'calc(100% + 113.64%)', height: 'calc(100% + 113.64%)', objectFit: 'contain' }} />
      </div>

      <div className="det-status-bar">
        <span className="det-status-time">{timeStr}</span>
        <div className="det-status-icons">
          <img src={imgIconMobileSignal} alt="" style={{ height: 12 }} />
          <img src={imgWifi}             alt="" style={{ height: 12 }} />
          <div className="det-battery">
            <img src={imgBatteryOutline} alt="" className="det-battery-outline" />
            <img src={imgBatteryFill}    alt="" className="det-battery-fill" />
            <img src={imgBatteryEnd}     alt="" className="det-battery-end" />
          </div>
        </div>
      </div>

      <div className="det-header">
        {!loading && city && (
          <>
            <h1 className="det-city">{city.name}</h1>
            <p className="det-sub">
              <span className="det-temp">{city.temp}°</span>
              <span className="det-pipe"> | </span>
              <span className="det-cond">{city.condition}</span>
            </p>
          </>
        )}
      </div>

      <div className="det-modal">

        <div className="det-ellipse3">
          <img src={imgEllipse3} alt="" style={{ position: 'absolute', inset: '-55.87%', width: 'calc(100% + 111.74%)', height: 'calc(100% + 111.74%)', objectFit: 'contain' }} />
        </div>
        <div className="det-ellipse4">
          <img src={imgEllipse4} alt="" style={{ position: 'absolute', inset: '-47.06%', width: 'calc(100% + 94.12%)', height: 'calc(100% + 94.12%)', objectFit: 'contain' }} />
        </div>

        <img src={imgHomeIndicator2} alt="" className="det-modal-pill" />

        <div
          className="det-drag-handle"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { drag.current = null; }}
        />

        <div className="det-sub-modal">

          <div className="det-sm-ellipse6">
            <img src={imgEllipse6} alt="" style={{ position: 'absolute', inset: '-56%', width: 'calc(100% + 112%)', height: 'calc(100% + 112%)', objectFit: 'contain' }} />
          </div>
          <div className="det-sm-ellipse7">
            <img src={imgEllipse7} alt="" style={{ position: 'absolute', inset: '-187.5% -20.98%', width: 'calc(100% + 41.96%)', height: 'calc(100% + 375%)', objectFit: 'contain' }} />
          </div>
          <div className="det-sm-ellipse8">
            <img src={imgEllipse8} alt="" style={{ position: 'absolute', inset: '-101.1% -3.5%', width: 'calc(100% + 7%)', height: 'calc(100% + 202.2%)', objectFit: 'contain' }} />
          </div>

          <div className="det-tabs">
            <button
              className={`det-tab det-tab--left ${forecastTab === 'hourly' ? 'active' : ''}`}
              onClick={() => setForecastTab('hourly')}
            >Hourly Forecast</button>
            <button
              className={`det-tab det-tab--right ${forecastTab === 'weekly' ? 'active' : ''}`}
              onClick={() => setForecastTab('weekly')}
            >Weekly Forecast</button>
            <div className="det-tab-separator">
              <img src={imgSeparator} alt="" style={{ position: 'absolute', inset: '-1px 0', width: '100%', height: 'calc(100% + 2px)' }} />
            </div>
            <div className="det-tab-underline">
              <div style={{ position: 'absolute', inset: '-3px 0 0 0' }}>
                <img src={imgUnderline} alt="" style={{ display: 'block', width: '100%', height: '100%' }} />
              </div>
            </div>
          </div>

          <div className="det-forecast-area">
            <div
              className="det-forecast-scroll"
              style={{
                transform:  `translateX(${forecastTab === 'weekly' ? '-370px' : '0'})`,
                transition: 'transform 0.3s ease',
              }}
            >
              <div className="det-forecast-panel">
                {loading
                  ? Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="det-forecast-item">
                        <Skeleton width={36} height={14} />
                        <Skeleton width={32} height={32} style={{ borderRadius: '50%' }} />
                        <Skeleton width={28} height={20} />
                      </div>
                    ))
                  : hourly.map((item, i) => (
                      <div key={i} className={`det-forecast-item ${item.active ? 'active' : ''}`}>
                        <span className="det-forecast-time">{item.time}</span>
                        <div className="det-forecast-icon-wrap">
                          <img src={icons.small[item.icon]} alt="" className="det-forecast-icon" />
                          {item.precip != null && <span className="det-forecast-precip">{item.precip}%</span>}
                        </div>
                        <span className="det-forecast-temp">{item.temp}°</span>
                      </div>
                    ))
                }
              </div>
              <div className="det-forecast-panel">
                {loading
                  ? Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="det-forecast-item">
                        <Skeleton width={36} height={14} />
                        <Skeleton width={32} height={32} style={{ borderRadius: '50%' }} />
                        <Skeleton width={28} height={20} />
                      </div>
                    ))
                  : weekly.map((item, i) => (
                      <div key={i} className={`det-forecast-item ${item.active ? 'active' : ''}`}>
                        <span className="det-forecast-time">{item.day}</span>
                        <div className="det-forecast-icon-wrap">
                          <img src={icons.small[item.icon]} alt="" className="det-forecast-icon" />
                          {item.precip != null && <span className="det-forecast-precip">{item.precip}%</span>}
                        </div>
                        <span className="det-forecast-temp">{item.temp}°</span>
                      </div>
                    ))
                }
              </div>
            </div>
          </div>
        </div>

        <div className="det-medium-widget">
          <img src={imgWidgets} alt="" className="det-medium-widget-img" />
        </div>

        <div className="det-widgets-grid">
          <div className="det-widgets-row">
            <div className="det-widget-small"><img src={imgUvIndex}    alt="" className="det-widget-img" /></div>
            <div className="det-widget-small"><img src={imgSunrise}    alt="" className="det-widget-img" /></div>
          </div>
          <div className="det-widgets-row">
            <div className="det-widget-small"><img src={imgWind}       alt="" className="det-widget-img" /></div>
            <div className="det-widget-small"><img src={imgRainfall}   alt="" className="det-widget-img" /></div>
          </div>
          <div className="det-widgets-row">
            <div className="det-widget-small"><img src={imgFeelsLike}  alt="" className="det-widget-img" /></div>
            <div className="det-widget-small"><img src={imgHumidity}   alt="" className="det-widget-img" /></div>
          </div>
          <div className="det-widgets-row">
            <div className="det-widget-small"><img src={imgVisibility} alt="" className="det-widget-img" /></div>
            <div className="det-widget-small"><img src={imgPressure}   alt="" className="det-widget-img" /></div>
          </div>
        </div>

        <div style={{ height: 40, flexShrink: 0 }} />
      </div>
    </div>
  );
}
