import { useEffect, useState } from 'react';
import Navbar from '../components/common/Navbar.jsx';
import GpsStatusCatCard from '../components/student/GpsStatusCatCard.jsx';
import TimetableOverrideCard from '../components/student/TimetableOverrideCard.jsx';
import InfoPanel from '../components/student/InfoPanel.jsx';
import AttendanceSummary from '../components/student/AttendanceSummary.jsx';
import { useGeolocation } from '../hooks/useGeolocation.js';
import { api } from '../services/api.js';

export default function DashboardPage() {
  const { coords, status } = useGeolocation();
  const [nowMessage, setNowMessage] = useState('Loading...');
  const [summary, setSummary] = useState(null);
  const [activeTab, setActiveTab] = useState('today');

  useEffect(() => {
    if (coords) {
      api
        .post('/student/attendance/mark', coords)
        .then(() => console.log('Attendance marked'))
        .catch((e) => console.error(e));
    }
  }, [coords]);

  useEffect(() => {
    api
      .get('/student/info-message')
      .then((res) => setNowMessage(res.data.message))
      .catch(() => setNowMessage('Welcome to your dashboard!'));

    api
      .get('/student/attendance/summary')
      .then((res) => setSummary(res.data))
      .catch(() => setSummary({ today: {}, week: {}, month: {} }));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-6">
        <div className="grid gap-4 md:grid-cols-2">
          <GpsStatusCatCard status={status} />
          <TimetableOverrideCard onChanged={() => console.log('Override changed')} />
        </div>

        <InfoPanel nowMessage={nowMessage} />

        <AttendanceSummary
          summary={summary}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </main>
    </div>
  );
}
