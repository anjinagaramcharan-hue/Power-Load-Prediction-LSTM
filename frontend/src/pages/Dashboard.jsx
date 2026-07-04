import { motion } from 'framer-motion';
import { Zap, TrendingUp, Clock, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Card from '../components/Card';

const mockData = [
  { time: '00:00', load: 120, predicted: 125 },
  { time: '04:00', load: 100, predicted: 105 },
  { time: '08:00', load: 250, predicted: 260 },
  { time: '12:00', load: 310, predicted: 300 },
  { time: '16:00', load: 290, predicted: 310 },
  { time: '20:00', load: 350, predicted: 340 },
  { time: '24:00', load: 150, predicted: 160 },
];

const stats = [
  { title: 'Current Usage', value: '310.5 kWh', icon: Zap, color: 'text-neonBlue', bg: 'bg-neonBlue/10' },
  { title: 'Predicted Peak', value: '350.2 kWh', icon: TrendingUp, color: 'text-red-400', bg: 'bg-red-400/10' },
  { title: 'Peak Time', value: '20:00', icon: Clock, color: 'text-neonGreen', bg: 'bg-neonGreen/10' },
  { title: 'Grid Status', value: 'Stable', icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-wide">Smart Grid <span className="text-gradient">Overview</span></h1>
        <p className="text-gray-400 mt-2 text-sm">Real-time monitoring and short-term LSTM predictions</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="hover:neon-border transition-all cursor-pointer group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-white tracking-wider">{stat.value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${stat.bg} group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Chart */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8"
      >
        <Card className="h-96 border-dark-700 neon-border p-2">
          <div className="p-4 flex justify-between items-center mb-2">
            <h2 className="text-xl font-bold tracking-wide">Load Forecast: Actual vs Predicted</h2>
            <div className="flex space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-neonBlue"></span>
                <span className="text-gray-400">Actual</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-neonGreen"></span>
                <span className="text-gray-400">Predicted</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={mockData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff66" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00ff66" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c1d29" vertical={false} />
              <XAxis dataKey="time" stroke="#4b5563" tick={{fill: '#9ca3af'}} />
              <YAxis stroke="#4b5563" tick={{fill: '#9ca3af'}} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0a0a0f', borderColor: '#1c1d29', borderRadius: '12px', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="load" stroke="#00f3ff" strokeWidth={3} fillOpacity={1} fill="url(#colorLoad)" />
              <Area type="monotone" dataKey="predicted" stroke="#00ff66" strokeWidth={3} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPredicted)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>
    </div>
  );
}
