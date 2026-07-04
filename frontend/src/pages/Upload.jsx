import { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, File, CheckCircle, Database } from 'lucide-react';
import Card from '../components/Card';

export default function Upload() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const simulateUpload = () => {
    if (!file) return;
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-wide">Upload <span className="text-gradient">Dataset</span></h1>
        <p className="text-gray-400 mt-2 text-sm">Provide household data CSV files for LSTM model training and evaluation</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="h-full">
            <div 
              className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center transition-all h-96 ${dragActive ? 'border-neonBlue bg-neonBlue/10' : 'border-dark-700 bg-dark-800'}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              {file ? (
                <>
                  <File className="w-16 h-16 text-neonBlue mb-4" />
                  <p className="text-white font-medium text-lg">{file.name}</p>
                  <p className="text-gray-500 text-sm mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  <button 
                    onClick={() => setFile(null)}
                    className="mt-6 text-sm text-red-400 hover:text-red-300 transition-colors"
                  >
                    Remove File
                  </button>
                </>
              ) : (
                <>
                  <UploadCloud className={`w-16 h-16 mb-4 ${dragActive ? 'text-neonBlue' : 'text-gray-500'}`} />
                  <p className="text-white font-medium text-lg mb-2">Drag & Drop your CSV file here</p>
                  <p className="text-gray-500 text-sm">or click to browse</p>
                  <label className="mt-6 cursor-pointer bg-dark-700 hover:bg-dark-600 text-white px-6 py-2 rounded-lg transition-colors font-medium text-sm">
                    Browse Files
                    <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} accept=".csv" />
                  </label>
                </>
              )}
            </div>

            {file && (
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={simulateUpload}
                disabled={uploading}
                className="w-full mt-6 bg-gradient-to-r from-neonBlue to-sky-600 hover:to-neonGreen text-dark-900 font-bold py-3 rounded-xl shadow-[0_0_15px_rgba(0,243,255,0.4)] transition-all uppercase tracking-widest text-sm flex justify-center items-center"
              >
                {uploading ? (
                  <>
                    <Database className="w-5 h-5 mr-2 animate-spin" />
                    Processing Data...
                  </>
                ) : (
                  <>
                    <UploadCloud className="w-5 h-5 mr-2" />
                    Upload & Preprocess
                  </>
                )}
              </motion.button>
            )}
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="h-full">
            <div className="flex items-center mb-6">
              <CheckCircle className="text-neonGreen w-6 h-6 mr-3" />
              <h2 className="text-xl font-bold">Data Requirements</h2>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-dark-800 rounded-xl border border-dark-700">
                <h3 className="text-neonBlue font-medium mb-1">Required Columns</h3>
                <p className="text-sm text-gray-400">Timestamp, Power_Usage, Temperature, Humidity</p>
              </div>
              <div className="p-4 bg-dark-800 rounded-xl border border-dark-700">
                <h3 className="text-neonBlue font-medium mb-1">Format</h3>
                <p className="text-sm text-gray-400">CSV (Comma Separated Values) only. Dates should be in ISO 8601 format.</p>
              </div>
              <div className="p-4 bg-dark-800 rounded-xl border border-dark-700">
                <h3 className="text-neonBlue font-medium mb-1">Maximum Size</h3>
                <p className="text-sm text-gray-400">500 MB per upload. Suggest batching if datasets are larger.</p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-neonBlue/5 border border-neonBlue border-opacity-30 rounded-xl text-sm text-neonBlue">
              <strong>Note:</strong> Data will automatically undergo feature scaling (MinMax) during the preprocessing pipeline before being feed into the LSTM module.
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
