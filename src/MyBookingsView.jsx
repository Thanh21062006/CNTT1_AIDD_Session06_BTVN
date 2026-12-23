import {useCallback, useEffect, useState} from 'react';
import {formatDateVi} from './utils/date.js';

export default function MyBookingsView() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [pendingCancel, setPendingCancel] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const loadBookings = useCallback(() => {
    setLoading(true);
    setError('');
    fetch('/api/bookings?owner=Nam')
      .then((res) => {
        if (!res.ok) throw new Error('Không tải được lịch của tôi');
        return res.json();
      })
      .then((data) => {
        setBookings(data);
      })
      .catch((err) => {
        setError(err.message || 'Đã có lỗi xảy ra');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const confirmCancel = async () => {
    if (!pendingCancel) return;
    setCancelling(true);
    setError('');
    setFeedback('');
    try {
      const res = await fetch(`/api/bookings/${pendingCancel.id}/cancel`, {
        method: 'PATCH',
      });
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || 'Không thể hủy lịch');
      }
      setPendingCancel(null);
      setFeedback('Đã hủy lịch họp thành công.');
      loadBookings();
    } catch (err) {
      setError(err.message || 'Không thể hủy lịch');
      setPendingCancel(null);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Lịch của tôi</h1>

      {feedback && <p className="feedback-text">{feedback}</p>}
      {error && <p className="error-text">{error}</p>}
      {loading && <p className="status-text">Đang tải...</p>}

      {!loading && !error && bookings.length === 0 && (
        <p className="status-text">Bạn chưa có lịch đặt phòng nào.</p>
      )}

      {!loading && bookings.length > 0 && (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article key={booking.id} className="card">
                <div className="card-body">
                  <h2 className="card-title">{booking.title}</h2>
                  <p className="card-meta">{booking.roomName}</p>
                  <p className="card-time">
                    {formatDateVi(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                  <div className="badge-row">
                    <span className={`status-badge ${isCancelled ? 'status-cancelled' : 'status-booked'}`}>
                      {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                    </span>
                  </div>
                </div>
                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setPendingCancel(booking)}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {pendingCancel && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cancel-dialog-title">
          <div className="modal-box">
            <h2 id="cancel-dialog-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-message">
              Bạn có chắc chắn muốn hủy lịch họp &ldquo;{pendingCancel.title}&rdquo; tại{' '}
              {pendingCancel.roomName} ({formatDateVi(pendingCancel.date)} · {pendingCancel.startTime}–
              {pendingCancel.endTime})?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-neutral"
                disabled={cancelling}
                onClick={() => setPendingCancel(null)}
              >
                Không
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={cancelling}
                onClick={confirmCancel}
              >
                {cancelling ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
