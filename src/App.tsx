import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import DataExploration from './pages/DataExploration'
import ModelTraining from './pages/ModelTraining'
import Results from './pages/Results'
import Prediction from './pages/Prediction'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/data" element={<DataExploration />} />
        <Route path="/training" element={<ModelTraining />} />
        <Route path="/results" element={<Results />} />
        <Route path="/predict" element={<Prediction />} />
      </Routes>
    </Layout>
  )
}

export default App
