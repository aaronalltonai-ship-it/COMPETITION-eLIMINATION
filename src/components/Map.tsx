import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Competitor } from '../services/geminiService';

// Fix for default marker icons in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const customUserIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface MapViewProps {
  userLocation: { latitude: number; longitude: number };
  competitors: Competitor[];
  businessName: string;
}

// Component to handle map bounds
function MapBounds({ userLocation, competitors }: { userLocation: { latitude: number; longitude: number }, competitors: Competitor[] }) {
  const map = useMap();

  useEffect(() => {
    if (!userLocation || !competitors.length) return;

    const bounds = L.latLngBounds([
      [userLocation.latitude, userLocation.longitude],
      ...competitors.map(c => [c.latitude, c.longitude] as [number, number])
    ]);

    map.fitBounds(bounds, { padding: [50, 50] });
  }, [map, userLocation, competitors]);

  return null;
}

export function MapView({ userLocation, competitors, businessName }: MapViewProps) {
  return (
    <div className="h-[500px] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200 z-0 relative">
      <MapContainer 
        center={[userLocation.latitude, userLocation.longitude]} 
        zoom={13} 
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* User Marker */}
        <Marker position={[userLocation.latitude, userLocation.longitude]} icon={customUserIcon}>
          <Popup>
            <div className="font-semibold text-slate-900">{businessName}</div>
            <div className="text-sm text-slate-500">Your Location</div>
          </Popup>
        </Marker>

        {/* Competitor Markers */}
        {competitors.map((competitor, index) => (
          <Marker 
            key={index} 
            position={[competitor.latitude, competitor.longitude]}
          >
            <Popup>
              <div className="font-semibold text-slate-900">{competitor.name}</div>
              <div className="text-sm text-slate-500 mb-2">{competitor.address}</div>
              <a 
                href={competitor.website.startsWith('http') ? competitor.website : `https://${competitor.website}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
              >
                Visit Website
              </a>
            </Popup>
          </Marker>
        ))}

        <MapBounds userLocation={userLocation} competitors={competitors} />
      </MapContainer>
    </div>
  );
}
