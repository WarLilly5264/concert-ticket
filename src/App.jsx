import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import EventPage from './pages/Home/EventPage';
import Admin from './pages/Admin/Admin';

const MAIN_EVENT = {
  dbId: 'cbea4e42-b6a6-41df-852a-377137ce9fa3',
  title: 'อินดี้คิดส์ปาร์ตี้ 3',
  date: '26 DECEMBER 2026',
  poster: '/indie-kids-3.png',
  schedule: [
    'Lineup:',
    'PADMI',
    'Solitaryn',
    'Moontage Daydream',
    'FongFord',
    'UBG.4US',
    'FKCREW',
    'IDIN',
    'SvckNid',
    'L4wW',
    'AkMiller',
    'Secret Door'
  ],
  onlinePrice: 150,
  doorPrice: 250,
  promoPairPrice: 250,
  promoEndDate: '2026-11-30T23:59:59+07:00' // หมดเขตโปรคู่เมื่อวาน (30 พ.ย. 2026)
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EventPage event={MAIN_EVENT} />} />
        <Route path="/INDIE_KIDS_3" element={<EventPage event={MAIN_EVENT} />} />
        <Route path="/INDIE_KIDS_X_BAANNAA" element={<Navigate to="/" replace />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;