import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Settings, BarChart2 } from 'lucide-react';
import Card from '../components/Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Prediction() {
  const [params, setParams] = useState({
    temperature: 24,
    humidity: 45,
    occupancy: 4,
    appliances: 12
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const mockPredictionData = [
    { hour: '+1h', load: 120 }, { hour: '+2h', load: 145 },
    { hour: '+3h', load: 180 }, { hour: '+4h', load: 210 },
    { hour: '+5h', load: 190 }, { hour: '+6h', load: 160 }
  ];

  const handlePredict = (e) => {
    e.preventDefault();
    setLoading(true);
    // Mocking an inference API call delay
    setTimeout(() => {
      setLoading(false);
      setResult({
        predictedMax: 210.5,
        mae: 0.14,
        rmse: 0.22,
        data: mockPredictionData
      });
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-wide">Live <span className="text-gradient">Prediction</span></h1>
        <p className="text-gray-400 mt-2 text-sm">Run LSTM inference with custom household parameters</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form Setup */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
          <Card className="neon-border h-full">
            <div className="flex items-center mb-6">
              <Settings className="text-neonBlue w-6 h-6 mr-3" />
              <h2 className="text-xl font-bold">Input Parameters</h2>
            </div>
            
            <form onSubmit={handlePredict} className="space-y-6">
              {Object.keys(params).map((key) => (
                <div key={key} className="space-y-2">
                  <label className="text-gray-400 text-sm capitalize">{key}</label>
                  <input 
                    type="number"
                    className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-neonBlue focus:ring-1 focus:ring-neonBlue transition-all"
                    value={params[key]}
                    onChange={(e) => setParams({ ...params, [key]: Number(e.target.value) })}
                  />
                </div>
              ))}
              
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full mt-4 bg-neonBlue/10 border border-neonBlue text-neonBlue hover:bg-neonBlue hover:text-dark-900 font-bold py-3 rounded-xl transition-all uppercase tracking-widest text-sm flex justify-center items-center"
              >
                {loading ? (
                  <Activity className="w-5 h-5 animate-spin" />
                ) : (
                  "Predict Load"
                )}
              </motion.button>
            </form>
          </Card>
        </motion.div>

        {/* Prediction Results */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2">
          {result ? (
            <div className="space-y-6 h-full flex flex-col">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-neonBlue/5 border-neonBlue border-opacity-50">
                  <p className="text-sm text-gray-400 mb-1">Max Predicted Load</p>
                  <h3 className="text-3xl font-bold text-white">{result.predictedMax} <span className="text-sm font-normal text-neonBlue">kWh</span></h3>
                </Card>
                <Card className="bg-dark-800 border-dark-700">
                  <p className="text-sm text-gray-400 mb-1">Mean Absolute Error (MAE)</p>
                  <h3 className="text-3xl font-bold text-neonGreen">{result.mae}</h3>
                </Card>
                <Card className="bg-dark-800 border-dark-700">
                  <p className="text-sm text-gray-400 mb-1">Root Mean Sq Error (RMSE)</p>
                  <h3 className="text-3xl font-bold text-yellow-400">{result.rmse}</h3>
                </Card>
              </div>

              <Card className="flex-1 min-h-[300px]">
                <div className="flex items-center mb-4">
                  <BarChart2 className="w-5 h-5 text-neonBlue mr-2" />
                  <h3 className="text-lg font-bold">6-Hour Forecast</h3>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={result.data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1c1d29" vertical={false} />
                      <XAxis dataKey="hour" stroke="#4b5563" />
                      <YAxis stroke="#4b5563" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0a0a0f', borderColor: '#1c1d29', borderRadius: '12px' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="load" 
                        stroke="#00f3ff" 
                        strokeWidth={3} 
                        dot={{ fill: '#00f3ff', strokeWidth: 2, r: 4 }} 
                        activeDot={{ r: 6, stroke: '#00ff66' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>
          ) : (
            <Card className="h-full flex flex-col items-center justify-center text-center opacity-50 border-dashed border-2 border-dark-700 bg-transparent">
              <Activity className="w-16 h-16 text-gray-600 mb-4" />
              <h2 className="text-xl font-bold text-gray-400">Awaiting Parameters</h2>
              <p className="text-gray-500 mt-2 text-sm max-w-sm">Enter the household environmental and usage parameters on the left and hit predict to generate LSTM forecasts.</p>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}
