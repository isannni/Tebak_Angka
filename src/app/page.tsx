import React from 'react';
// Import komponen Navbar Anda
import Navbar from "./components/common/navbar/navbar";
// Import komponen Game Tebak Angka dari lokasi barunya
import TebakAngkaGame from '@/app/components/common/game/TebakAngka'; 

// Gaya sederhana untuk konten utama
const mainStyles: React.CSSProperties = {
  padding: '40px 20px',
  textAlign: 'center',
  minHeight: '100vh',
  backgroundColor: '#f0f0f0', 
};

export default function Home() {
  return (
    <>
      {/* Navbar Anda dari struktur project */}
      <Navbar /> 
      
      {/* Konten Utama Halaman */}
      <main style={mainStyles}>
        
        <h1 style={{ marginBottom: '30px', color: '#1a1a1a' }}>
          Tebak Angka: Uji Logika JavaScript Dasar Anda!
        </h1>
        
        {/* Panggil komponen game Tebak Angka di sini */}
        <TebakAngkaGame /> 
        
      </main>
    </>
  );
}