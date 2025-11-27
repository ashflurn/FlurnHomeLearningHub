
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Onboarding from './pages/Onboarding';
import DashboardLayout from './components/DashboardLayout';
import DashboardOverview from './pages/Dashboard';
import Vendors from './pages/Vendors';
import Payments from './pages/Payments';
import Classes from './pages/Classes';
import CommunityTimetable from './pages/CommunityTimetable';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/timetable" element={<CommunityTimetable />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="vendors" element={<Vendors />} />
          <Route path="classes" element={<Classes />} />
          <Route path="payments" element={<Payments />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
