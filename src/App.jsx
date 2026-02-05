import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import JobListingPage from './pages/JobListingPage';
import JobDetailsPage from './pages/JobDetailsPage';
import SavedJobsPage from './pages/SavedJobsPage';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<JobListingPage />} />
          <Route path="/job/:id" element={<JobDetailsPage />} />
          <Route path="/saved" element={<SavedJobsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
