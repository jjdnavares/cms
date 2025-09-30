import React from 'react';

// In a real application, you would use a charting library like Chart.js or Recharts
// For now, we'll create a visually appealing simplified chart

interface DataPoint {
  label: string;
  value: number;
}

interface ActivityChartProps {
  data: DataPoint[];
  period?: 'day' | 'week' | 'month' | 'year';
  onPeriodChange?: (period: 'day' | 'week' | 'month' | 'year') => void;
}

export function ActivityChart({ data, period = 'week', onPeriodChange }: ActivityChartProps) {
  // Find the maximum value in our data to scale the chart
  const maxValue = Math.max(...data.map(d => d.value), 1); // Ensure we don't divide by zero
  
  // Generate colors for the bars
  const getBarColor = (index: number, total: number) => {
    // Create a gradient from blue to indigo
    const hue = 210 + (index / total) * 40; // Hue from 210 (blue) to 250 (indigo)
    const saturation = 85 - (index / total) * 10; // Saturation reducing slightly
    const lightness = 55; // Keep lightness consistent
    
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  };
  
  return (
    <div>
      {/* Period Selection */}
      {onPeriodChange && (
        <div className="flex items-center justify-end mb-4 gap-1">
          <span className="text-sm text-gray-500 mr-2">View:</span>
          <button 
            onClick={() => onPeriodChange('day')}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${period === 'day' 
              ? 'bg-blue-600 text-white shadow-sm' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Day
          </button>
          <button 
            onClick={() => onPeriodChange('week')}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${period === 'week' 
              ? 'bg-blue-600 text-white shadow-sm' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Week
          </button>
          <button 
            onClick={() => onPeriodChange('month')}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${period === 'month' 
              ? 'bg-blue-600 text-white shadow-sm' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Month
          </button>
          <button 
            onClick={() => onPeriodChange('year')}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${period === 'year' 
              ? 'bg-blue-600 text-white shadow-sm' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Year
          </button>
        </div>
      )}
      
      {/* Chart Container */}
      <div className="bg-gradient-to-b from-gray-50 to-white rounded-lg border border-gray-100 p-4">
        {/* Y-axis grid lines */}
        <div className="relative h-[220px]">
          {[0, 1, 2, 3, 4].map((_, i) => (
            <div 
              key={i} 
              className="absolute w-full border-t border-gray-100 z-0"
              style={{ bottom: `${(i * 25)}%` }}
            />
          ))}
          
          {/* Bars */}
          <div className="flex items-end h-full justify-between relative z-10 px-2">
            {data.map((point, i) => {
              const height = (point.value / maxValue) * 100;
              return (
                <div key={i} className="flex flex-col items-center group">
                  <div className="relative w-full flex flex-col items-center">
                    {/* Tooltip */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full mb-2 bg-gray-800 text-white text-xs py-1 px-2 rounded shadow-lg pointer-events-none whitespace-nowrap z-10">
                      {point.value} views
                    </div>
                    {/* Bar with gradient */}
                    <div 
                      className="w-6 sm:w-7 md:w-8 rounded-t-md shadow-sm overflow-hidden" 
                      style={{ 
                        height: `${Math.max(height, 2)}%`,
                      }}
                    >
                      <div 
                        className="h-full w-full opacity-90 group-hover:opacity-100 transition-opacity"
                        style={{
                          background: `linear-gradient(180deg, ${getBarColor(i, data.length-1)}, ${getBarColor(i + 0.7, data.length-1)})`
                        }}
                      />
                    </div>
                  </div>
                  <div className="h-6 flex items-center justify-center">
                    <span className="text-xs font-medium text-gray-500 mt-1">{point.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Bottom note */}
        <div className="mt-2 text-center">
          <span className="text-xs text-gray-400 italic">Analytics data for {period === 'day' ? 'today' : period === 'week' ? 'this week' : period === 'month' ? 'this month' : 'this year'}</span>
        </div>
      </div>
    </div>
  );
}
