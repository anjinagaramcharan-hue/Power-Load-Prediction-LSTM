import { Download, FileText, PieChart } from 'lucide-react';
import Card from '../components/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Reports() {
  const data = [
    { name: 'Monday', error: 0.14 },
    { name: 'Tuesday', error: 0.12 },
    { name: 'Wednesday', error: 0.18 },
    { name: 'Thursday', error: 0.15 },
    { name: 'Friday', error: 0.11 },
    { name: 'Saturday', error: 0.22 },
    { name: 'Sunday', error: 0.25 },
  ];

  return (
    <div className="space-y-6">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide">Analysis <span className="text-gradient">Reports</span></h1>
          <p className="text-gray-400 mt-2 text-sm">Performance metrics and downloadable summaries</p>
        </div>
        <button className="bg-dark-800 hover:bg-dark-700 text-neonBlue border border-neonBlue px-6 py-2 rounded-lg font-medium transition-all flex items-center shadow-[0_0_10px_rgba(0,243,255,0.1)]">
          <Download className="w-4 h-4 mr-2" /> Download Full PDF
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {[
          { title: 'Weekly Prediction Accuracy', val: '92.4%', color: 'text-neonGreen' },
          { title: 'Average MAE', val: '0.142', color: 'text-yellow-400' },
          { title: 'Total Inferences', val: '1,420', color: 'text-neonBlue' }
        ].map(metric => (
          <Card key={metric.title} className="text-center">
            <h3 className="text-sm text-gray-400 mb-2">{metric.title}</h3>
            <p className={`text-4xl font-bold ${metric.color}`}>{metric.val}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-bold mb-4 flex items-center">
            <PieChart className="w-5 h-5 mr-2 text-neonBlue" /> Weekly Error Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1c1d29" vertical={false} />
                <XAxis dataKey="name" stroke="#4b5563" tick={{fontSize: 12}} />
                <YAxis stroke="#4b5563" />
                <Tooltip 
                  cursor={{fill: '#1c1d29'}}
                  contentStyle={{ backgroundColor: '#0a0a0f', borderColor: '#1c1d29', borderRadius: '12px' }}
                />
                <Bar dataKey="error" fill="#00f3ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="font-bold mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-neonGreen" /> Recent Exported Documents
          </h3>
          <div className="space-y-3">
            {[
              { name: 'Model_Evaluation_Metrics_v2.pdf', date: 'Oct 24, 2026', size: '2.4 MB' },
              { name: 'Grid_Prediction_Logs_Q3.csv', date: 'Oct 20, 2026', size: '15 MB' },
              { name: 'Hyperparameter_Tuning_Summary.pdf', date: 'Oct 15, 2026', size: '1.1 MB' },
              { name: 'Feature_Importance_Graph.png', date: 'Oct 12, 2026', size: '840 KB' },
            ].map(doc => (
              <div key={doc.name} className="flex justify-between items-center p-3 bg-dark-800 rounded-lg hover:bg-dark-700 transition-colors cursor-pointer group">
                <div className="flex items-center">
                  <FileText className="w-4 h-4 mr-3 text-gray-500 group-hover:text-neonBlue transition-colors" />
                  <div>
                    <p className="text-sm text-white font-medium">{doc.name}</p>
                    <p className="text-xs text-gray-500">{doc.date}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400 font-mono">{doc.size}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
