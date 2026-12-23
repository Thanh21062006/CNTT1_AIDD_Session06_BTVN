import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsView from './RoomsView.jsx';
import MyBookingsView from './MyBookingsView.jsx';

const TABS = [
  {id: 'booking', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'my-bookings', label: 'Lịch của tôi'},
];

export default function App() {
  const [activeTab, setActiveTab] = useState('booking');
  const [bookingPreset, setBookingPreset] = useState({roomId: '1', date: '2026-12-16', key: 0});

  const handleBookRoom = (roomId, date) => {
    setBookingPreset((prev) => ({roomId, date, key: prev.key + 1}));
    setActiveTab('booking');
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <span className="brand-title">Đặt phòng họp</span>
          <nav className="nav-tabs" aria-label="Điều hướng chính">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`nav-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="app-main">
        {activeTab === 'booking' && (
          <section className="page-section">
            <h1 className="page-title">Đặt phòng</h1>
            <BookingForm preset={bookingPreset} />
          </section>
        )}
        {activeTab === 'rooms' && <RoomsView onBookRoom={handleBookRoom} />}
        {activeTab === 'my-bookings' && <MyBookingsView />}
      </main>
    </div>
  );
}
