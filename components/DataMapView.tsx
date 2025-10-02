
import React from 'react';
import { SoilMoistureRecord } from '../types';

interface DataMapViewProps {
  records: SoilMoistureRecord[];
  selectedSite: string | null;
  onSelectSite: (siteId: string) => void;
}

// Helper function to map a value from one range to another
const mapRange = (value: number, inMin: number, inMax: number, outMin: number, outMax: number) => {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};

// Generates a color from brown (dry) to blue (wet)
const moistureToColor = (moisture: number, minMoisture: number, maxMoisture: number) => {
  const hue = mapRange(moisture, minMoisture, maxMoisture, 15, 210); // brown to blue
  const saturation = mapRange(moisture, minMoisture, maxMoisture, 40, 70);
  const lightness = mapRange(moisture, minMoisture, maxMoisture, 30, 50);
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};


const DataMapView: React.FC<DataMapViewProps> = ({ records, selectedSite, onSelectSite }) => {
  const moistureValues = records.map(r => r.moisture);
  const minMoisture = Math.min(...moistureValues);
  const maxMoisture = Math.max(...moistureValues);

  const sortedRecords = [...records].sort((a, b) => a.siteId.localeCompare(b.siteId));

  return (
    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 h-full">
      <h3 className="text-lg font-semibold text-slate-200 mb-4 text-center">Soil Moisture Map</h3>
      <div className="grid grid-cols-6 gap-2">
        {sortedRecords.map(record => {
          const bgColor = moistureToColor(record.moisture, minMoisture, maxMoisture);
          const isSelected = selectedSite === record.siteId;
          
          return (
            <button
              key={record.siteId}
              onClick={() => onSelectSite(record.siteId)}
              className={`aspect-square rounded-md flex flex-col items-center justify-center text-white text-xs font-bold transition-all duration-200 transform hover:scale-110 hover:z-10 ${isSelected ? 'ring-4 ring-sky-400 z-10 scale-110' : 'ring-1 ring-black/20'}`}
              style={{ backgroundColor: bgColor }}
              title={`Site: ${record.siteId}\nMoisture: ${record.moisture.toFixed(3)} m³/m³`}
            >
              <span className="block">{record.siteId.split('-')[0]}</span>
              <span className="block font-normal text-gray-200">{record.siteId.split('-')[1]}</span>
            </button>
          );
        })}
      </div>
       <div className="flex justify-between items-center mt-4 text-xs text-slate-400 px-1">
          <span>Dry ({minMoisture.toFixed(2)})</span>
           <div className="flex-grow h-2 mx-2 rounded-full bg-gradient-to-r from-yellow-800 via-teal-600 to-blue-500"></div>
          <span>Wet ({maxMoisture.toFixed(2)})</span>
       </div>
    </div>
  );
};

export default DataMapView;
