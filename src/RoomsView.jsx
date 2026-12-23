import {useEffect, useRef, useState} from 'react';
import {formatDateVi} from './utils/date.js';

export default function RoomsView({onBookRoom}) {
  const [date, setDate] = useState('2026-12-14');
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const dateInputRef = useRef(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    Promise.all([
      fetch('/api/rooms').then((res) => {
        if (!res.ok) throw new Error('Không tải được danh sách phòng');
        return res.json();
      }),
      fetch(`/api/bookings?date=${encodeURIComponent(date)}`).then((res) => {
        if (!res.ok) throw new Error('Không tải được lịch đặt phòng');
        return res.json();
      }),
    ])
      .then(([roomsData, bookingsData]) => {
        if (!active) return;
        setRooms(roomsData);
        setBookings(bookingsData);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Đã có lỗi xảy ra');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [date]);

  const openDatePicker = () => {
    if (dateInputRef.current?.showPicker) {
      try {
        dateInputRef.current.showPicker();
      } catch {
        // Fallback: native input click handles it
      }
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Phòng họp</h1>

      <div className="filter-bar">
        <label className="date-pill" onClick={openDatePicker}>
          <span>Ngày: {formatDateVi(date)}</span>
          <input
            ref={dateInputRef}
            type="date"
            aria-label="Chọn ngày xem phòng họp"
            className="date-pill-input"
            value={date}
            onChange={(event) => {
              if (event.target.value) setDate(event.target.value);
            }}
          />
        </label>
      </div>

      {error && <p className="error-text">{error}</p>}
      {loading && <p className="status-text">Đang tải...</p>}

      {!loading && !error && (
        <div className="card-grid">
          {rooms.map((room) => {
            const roomBookings = bookings.filter((b) => Number(b.roomId) === Number(room.id));
            return (
              <article key={room.id} className="card">
                <div className="card-body">
                  <h2 className="card-title">{room.name}</h2>
                  <p className="card-meta">Sức chứa: {room.capacity} người</p>
                  <div className="card-slots">
                    {roomBookings.length === 0 ? (
                      <p className="slot-line">Còn trống cả ngày</p>
                    ) : (
                      roomBookings.map((slot) => (
                        <p key={slot.id} className="slot-line">
                          {slot.startTime}–{slot.endTime} đã đặt
                        </p>
                      ))
                    )}
                  </div>
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onBookRoom(String(room.id), date)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
