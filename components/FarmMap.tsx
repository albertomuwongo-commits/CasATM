
import React, { useEffect, useRef } from 'react';
import { Farm, UserLocation } from '../types';
import { MapPin, Home, Plus, Minus, Navigation } from 'lucide-react';

declare const L: any;

interface FarmMapProps {
  farms: Farm[];
  selectedFarmId: string | null;
  onSelectFarm: (id: string) => void;
  userLocation: UserLocation | null;
}

const FarmMap: React.FC<FarmMapProps> = ({ farms, selectedFarmId, onSelectFarm, userLocation }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<{ [key: string]: any }>({});
  const routesRef = useRef<any[]>([]);
  const userMarkerRef = useRef<any>(null);

  useEffect(() => {
    if (mapContainerRef.current && typeof L !== 'undefined') {
      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        scrollWheelZoom: true,
      }).setView([-12.35, 17.5], 6);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      // Farm Markers
      farms.forEach((farm) => {
        const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${farm.location.lat},${farm.location.lng}`;
        
        const marker = L.marker([farm.location.lat, farm.location.lng])
          .addTo(map)
          .bindPopup(`
            <div style="font-family: 'Inter', sans-serif; padding: 4px; min-width: 160px;">
              <b style="color: #064e3b; font-size: 14px; display: block; margin-bottom: 2px;">${farm.name}</b>
              <span style="font-size: 11px; color: #64748b; display: block; margin-bottom: 10px;">${farm.location.address}</span>
              <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" 
                 style="display: flex; align-items: center; justify-content: center; gap: 6px; background-color: #10b981; color: white; text-decoration: none; padding: 8px 12px; border-radius: 8px; font-size: 11px; font-weight: bold; transition: background-color 0.2s;">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>
                COMO CHEGAR
              </a>
            </div>
          `);

        marker.on('click', () => {
          onSelectFarm(farm.id);
        });

        markersRef.current[farm.id] = marker;
      });

      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [farms, onSelectFarm]);

  // Handle User Location update on Map
  useEffect(() => {
    if (mapInstanceRef.current && userLocation) {
      // Clear previous user marker and routes
      if (userMarkerRef.current) userMarkerRef.current.remove();
      routesRef.current.forEach(r => r.remove());
      routesRef.current = [];

      // Custom Icon for User
      const userIcon = L.divIcon({
        className: 'user-location-marker',
        html: `
          <div class="relative flex items-center justify-center">
            <div class="absolute w-8 h-8 bg-blue-500/20 rounded-full animate-ping"></div>
            <div class="relative w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
          </div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });

      userMarkerRef.current = L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
        .addTo(mapInstanceRef.current)
        .bindPopup(`<b>Você está aqui</b><br/>${userLocation.address || ''}`)
        .openPopup();

      // Suggest routes to nearest 3 farms
      const sortedByDist = [...farms].sort((a, b) => {
        const d1 = Math.sqrt(Math.pow(a.location.lat - userLocation.lat, 2) + Math.pow(a.location.lng - userLocation.lng, 2));
        const d2 = Math.sqrt(Math.pow(b.location.lat - userLocation.lat, 2) + Math.pow(b.location.lng - userLocation.lng, 2));
        return d1 - d2;
      }).slice(0, 3);

      sortedByDist.forEach(farm => {
        const route = L.polyline([
          [userLocation.lat, userLocation.lng],
          [farm.location.lat, farm.location.lng]
        ], {
          color: '#3b82f6',
          weight: 2,
          opacity: 0.6,
          dashArray: '5, 10'
        }).addTo(mapInstanceRef.current);
        
        routesRef.current.push(route);
      });

      // Adjust view to show user and nearest farms
      const group = new L.featureGroup([
        userMarkerRef.current,
        ...sortedByDist.map(f => markersRef.current[f.id])
      ]);
      mapInstanceRef.current.fitBounds(group.getBounds(), { padding: [50, 50] });
    }
  }, [userLocation, farms]);

  useEffect(() => {
    if (mapInstanceRef.current && selectedFarmId) {
      const farm = farms.find(f => f.id === selectedFarmId);
      if (farm) {
        mapInstanceRef.current.setView([farm.location.lat, farm.location.lng], 12);
        markersRef.current[selectedFarmId]?.openPopup();
      }
    }
  }, [selectedFarmId, farms]);

  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();
  const handleReset = () => mapInstanceRef.current?.setView([-12.35, 17.5], 6);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainerRef} className="w-full h-full z-0" />
      
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
        <button onClick={handleZoomIn} className="bg-white p-2 rounded-xl shadow-lg border border-slate-100 text-emerald-600 hover:bg-emerald-50 transition-all"><Plus size={20} /></button>
        <button onClick={handleZoomOut} className="bg-white p-2 rounded-xl shadow-lg border border-slate-100 text-emerald-600 hover:bg-emerald-50 transition-all"><Minus size={20} /></button>
        <button onClick={handleReset} className="bg-white p-2 rounded-xl shadow-lg border border-slate-100 text-emerald-600 hover:bg-emerald-50 transition-all"><Home size={20} /></button>
      </div>
      
      <div className="absolute bottom-4 left-4 z-[1000] flex flex-col gap-2 pointer-events-none">
        <div className="bg-emerald-900/80 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-bold text-white flex items-center gap-2 border border-emerald-700/50 shadow-2xl">
          <MapPin size={12} className="text-emerald-400" />
          Mapa Nacional de Produção - CasATM
        </div>
        {userLocation && (
          <div className="bg-blue-900/80 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-bold text-white flex items-center gap-2 border border-blue-700/50 shadow-2xl">
            <Navigation size={12} className="text-blue-400" />
            Sugestões de Rotas Ativas
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmMap;
