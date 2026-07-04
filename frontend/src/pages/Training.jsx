import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Play, StopCircle, RefreshCw } from 'lucide-react';
import Card from '../components/Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Training() {
  const [isTraining, setIsTraining] = useState(false);
  const [progress, setProgress] = useState(0);
  const [epoch, setEpoch] = useState(0);
  const totalEpochs = 50;

  const [lossData, setLossData] = useState([]);

  useEffect(() => {
    let interval;
    if (isTraining && progress < 100) {
      interval = setInterval(() => {
        setProgress(p => {
          const newProgress = Math.min(p + 2, 100);
          setEpoch(Math.ceil((newProgress / 100) * totalEpochs));
          
          if (newProgress % 10 === 0) {
            setLossData(prev => [
              ...prev, 
              { epoch: Math.ceil((newProgress / 100) * totalEpochs), loss: Math.max(0.1, 1 - (newProgress / 100) + (Math.random() * 0.1)), valLoss: Math.max(0.15, 1 - (newProgress / 100) + (Math.random() * 0.15)) }
            ]);
          }

          if (newProgress === 100) setIsTraining(false);
          return newProgress;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isTraining, progress, totalEpochs]);

  const startTraining = () => {
    setIsTraining(true);
    setProgress(0);
    setEpoch(0);
    setLossData([{ epoch: 0, loss: 1.0, valLoss: 1.1 }]);
  };

  const stopTraining = () => {
    setIsTraining(false);
  };

  return (
    <div className="space-y-6">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide">Model <span className="text-gradient">Training</span></h1>
          <p className="text-gray-400 mt-2 text-sm">Fine-tune the LSTM network on grid data</p>
        </div>
        <div className="space-x-4">
          {!isTraining ? (
            <button onClick={startTraining} className="bg-neonBlue/10 hover:bg-neonBlue text-neonBlue hover:text-dark-900 border border-neonBlue px-6 py-2 rounded-lg font-bold transition-all flex items-center shadow-[0_0_10px_rgba(0,243,255,0.2)]">
              <Play className="w-4 h-4 mr-2" /> Start Training
            </button>
          ) : (
            <button onClick={stopTraining} className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500 px-6 py-2 rounded-lg font-bold transition-all flex items-center shadow-[0_0_10px_rgba(239,68,68,0.2)]">
              <StopCircle className="w-4 h-4 mr-2" /> Stop Early
            </button>
          )}
        </div>
      </header>

      <Card className="neon-border mb-6">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center">
            <BrainCircuit className={`w-6 h-6 mr-3 ${isTraining ? 'text-neonBlue animate-pulse' : 'text-gray-500'}`} />
            <h2 className="text-xl font-bold">Training Progress</h2>
          </div>
          <span className="text-neonBlue font-mono text-sm">Epoch {epoch} / {totalEpochs}</span>
        </div>
        
        <div className="w-full bg-dark-900 rounded-full h-4 mb-4 overflow-hidden border border-dark-700">
          <motion.div 
            className="bg-gradient-to-r from-neonBlue to-neonGreen h-4 rounded-full relative"
            style={{ width: `${progress}%` }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          >
            {isTraining && (
              <div className="absolute top-0 left-0 w-full h-full bg-white/20 animate-[shimmer_1s_infinite]" />
            )}
          </motion.div>
        </div>
        
        <div className="flex justify-between text-xs text-gray-500 font-mono">
          <span>0%</span>
          <span>{progress}%</span>
          <span>100%</span>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="font-bold mb-4 flex items-center">
            <RefreshCw className="w-4 h-4 mr-2 text-neonBlue" /> Loss vs Validation Loss
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lossData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1c1d29" vertical={false} />
                <XAxis dataKey="epoch" stroke="#4b5563" />
                <YAxis stroke="#4b5563" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0f', borderColor: '#1c1d29', borderRadius: '12px' }}
                />
                <Line type="monotone" dataKey="loss" stroke="#00f3ff" strokeWidth={2} dot={false} name="Training Loss" />
                <Line type="monotone" dataKey="valLoss" stroke="#00ff66" strokeWidth={2} dot={false} name="Validation Loss" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="font-bold mb-4">Hyperparameters</h3>
          <div className="space-y-4">
            <div className="flex justify-between border-b border-dark-700 pb-2">
              <span className="text-gray-400 text-sm">Learning Rate</span>
              <span className="text-white font-mono text-sm">0.001</span>
            </div>
            <div className="flex justify-between border-b border-dark-700 pb-2">
              <span className="text-gray-400 text-sm">Batch Size</span>
              <span className="text-white font-mono text-sm">64</span>
            </div>
            <div className="flex justify-between border-b border-dark-700 pb-2">
              <span className="text-gray-400 text-sm">Optimizer</span>
              <span className="text-white font-mono text-sm text-neonBlue">Adam</span>
            </div>
            <div className="flex justify-between border-b border-dark-700 pb-2">
              <span className="text-gray-400 text-sm">LSTM Units</span>
              <span className="text-white font-mono text-sm">128, 64</span>
            </div>
            <div className="flex justify-between pb-2">
              <span className="text-gray-400 text-sm">Dropout</span>
              <span className="text-white font-mono text-sm">0.2</span>
            </div>
          </div>
        </Card>
      </div>

    </div>
  );
}
