import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useTranslation } from 'react-i18next';
import { getTouristSpots, getCrowdDensityLevel } from '../services/mapService';

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const Map = ({ preferences = {} }) => {
  const { t, i18n } = useTranslation();
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredSpots, setFilteredSpots] = useState([]);

  // Mock data for local guides
  const localGuides = [
    { id: 1, name: "Rajesh Kumar", phone: "+91 98765 43210", rating: 4.8 },
    { id: 2, name: "Priya Sharma", phone: "+91 98765 43211", rating: 4.9 },
    { id: 3, name: "Amit Patel", phone: "+91 98765 43212", rating: 4.7 }
  ];

  useEffect(() => {
    const fetchSpots = async () => {
      try {
        const data = await getTouristSpots();
        setSpots(data);
        setFilteredSpots(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching tourist spots:', error);
        setLoading(false);
      }
    };

    fetchSpots();
  }, []);

  useEffect(() => {
    // Filter spots based on preferences
    if (Object.values(preferences).some(pref => pref)) {
      const activePreferences = Object.entries(preferences)
        .filter(([key, value]) => value)
        .map(([key]) => key);
      
      const filtered = spots.filter(spot => 
        activePreferences.includes(spot.category)
      );
      setFilteredSpots(filtered);
    } else {
      setFilteredSpots(spots);
    }
  }, [preferences, spots]);

  // Function to get crowd density color
  const getCrowdColor = (density) => {
    if (density >= 80) return '#ff0000'; // Red for very busy
    if (density >= 60) return '#ff9900'; // Orange for busy
    if (density >= 40) return '#ffff00'; // Yellow for moderate
    return '#00ff00'; // Green for quiet
  };

  // Function to open Google Maps
  const openGoogleMaps = (lat, lng) => {
    const url = `https://www.google.com/maps?q=${lat},${lng}`;
    window.open(url, '_blank');
  };

  if (loading) {
    return <div className="map-loading">{t('loading_map')}</div>;
  }

  // Dehradun center coordinates
  const center = [30.3165, 78.0322];

  return (
    <div className="map-container">
      <h2>{t('map_title')}</h2>
      <MapContainer center={center} zoom={13} style={{ height: '500px', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {filteredSpots.map(spot => {
          // Get the localized name and description
          const name = spot[`name_${i18n.language}`] || spot.name;
          const description = spot[`description_${i18n.language}`] || spot.description;
          
          // Get crowd density level and text
          const densityLevel = getCrowdDensityLevel(spot.crowdDensity);
          const densityText = t(densityLevel);
          
          return (
            <Marker 
              key={spot.id} 
              position={[spot.lat, spot.lng]}
              icon={L.divIcon({
                className: 'custom-icon',
                html: `<div class="marker" style="background-color: ${getCrowdColor(spot.crowdDensity)}"></div>`,
                iconSize: [30, 30],
                iconAnchor: [15, 30]
              })}
            >
              <Popup>
                <div className="spot-popup">
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <div className="spot-info">
                    <div className="crowd-density">
                      <span>{t('crowd_density')}: </span>
                      <span className={`density-${densityLevel}`}>{densityText} ({spot.crowdDensity}%)</span>
                    </div>
                    <div className="weather">
                      <span>{t('weather')}: </span>
                      <span>{spot.weather}</span>
                    </div>
                  </div>
                  
                  <div className="local-guides">
                    <h4>{t('local_guides')}</h4>
                    {localGuides.map(guide => (
                      <div key={guide.id} className="guide-info">
                        <span>{guide.name}</span>
                        <span>{t('contact')}: {guide.phone}</span>
                        <span>⭐ {guide.rating}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button 
                    className="navigate-btn" 
                    onClick={() => openGoogleMaps(spot.lat, spot.lng)}
                  >
                    {t('navigate')} via Google Maps
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default Map;