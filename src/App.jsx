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
  // เวลาปิดรับจองบัตรออนไลน์ (ISO 8601 เวลาไทย +07:00) — ปรับเวลาได้ถ้ายังต้องการเปิดขายวันนี้
  salesCloseDate: '2026-12-26T00:00:00+07:00',
  promos: [
    {
      id: 'duo',
      label: 'โปรคู่',
      bannerText: '🔥 PROMO มา 2 คน: 250฿ (เฉลี่ยคนละ 125฿)',
      qty: 2,
      price: 250,
      startDate: '2026-11-01T00:00:00+07:00',
      endDate: '2026-11-30T23:59:59+07:00'
    },
    {
      id: 'buy3get1',
      label: 'โปร 3 แถม 1',
      bannerText: '🔥 PROMO 3 แถม 1: รับบัตร 4 ใบ เพียง 450฿ (ปกติ 600฿) | 8 - 16 ธ.ค. 2026',
      qty: 4,
      price: 450,
      startDate: '2026-12-08T00:00:00+07:00',
      endDate: '2026-12-16T23:59:59+07:00'
    }
  ]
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