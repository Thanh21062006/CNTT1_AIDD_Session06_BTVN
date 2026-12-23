import {useEffect, useState} from 'react';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({preset}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() => ({
    ...empty,
    ...(preset?.key ? {roomId: preset.roomId, date: preset.date} : {}),
  }));
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  useEffect(() => {
    if (preset?.key) {
      setForm((prev) => ({...prev, roomId: preset.roomId, date: preset.date}));
      setMessage('');
    }
  }, [preset]);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
    const result = await response.json();
    setMessage(response.ok ? 'Đã đặt phòng' : result.error);
  };

  return (
    <form className="booking-form" onSubmit={submit}>
      <label className="form-field">Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label className="form-field">Nội dung <input {...field('title')} /></label>
      <label className="form-field">Ngày <input type="date" {...field('date')} /></label>
      <label className="form-field">Từ <input type="time" {...field('startTime')} /></label>
      <label className="form-field">Đến <input type="time" {...field('endTime')} /></label>
      <button type="submit" className="btn-primary">Đặt phòng</button>
      {message && <p className="form-message">{message}</p>}
    </form>
  );
}
