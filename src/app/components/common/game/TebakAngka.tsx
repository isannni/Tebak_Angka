'use client'
import React, { useState, FormEvent, ChangeEvent } from 'react';
import styles from './TebakAngka.module.css'; 

// Fungsi untuk menghasilkan angka acak antara 0 dan 50 (Inklusif)
const generateRandomNumber = (): number => {
  // Math.floor(Math.random() * (Max - Min + 1)) + Min
  return Math.floor(Math.random() * 51); 
};

const MAX_GUESSES = 10;
const MIN_NUMBER = 0; // Diubah dari 1 menjadi 0
const MAX_NUMBER = 50; // Diubah dari 100 menjadi 50

// Ganti nama ekspor menjadi TebakAngka (sesuai dengan nama file dan konvensi)
export default function TebakAngka() {
  const [randomNumber, setRandomNumber] = useState<number>(generateRandomNumber);
  const [guess, setGuess] = useState<string>('');
  const [message, setMessage] = useState<string>(
    `Masukkan angka antara ${MIN_NUMBER} dan ${MAX_NUMBER}.`
  );
  const [attempts, setAttempts] = useState<number>(0);
  const [gameOver, setGameOver] = useState<boolean>(false);

  // LOGIKA UTAMA: Menangani submit tebakan
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); 
    
    const userGuess = parseInt(guess);

    // Validasi input
    // Konstanta validasi kini menggunakan 0 dan 50
    if (isNaN(userGuess) || userGuess < MIN_NUMBER || userGuess > MAX_NUMBER) {
      setMessage(`Harap masukkan angka yang valid antara ${MIN_NUMBER} dan ${MAX_NUMBER}.`);
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    // LOGIKA PERBANDINGAN
    if (userGuess === randomNumber) {
      setMessage(`Selamat! Anda berhasil menebak angka ${randomNumber} dalam ${newAttempts} percobaan! 🎉`);
      setGameOver(true);
    } else if (newAttempts >= MAX_GUESSES) {
      setMessage(`Gagal! Anda telah mencapai batas ${MAX_GUESSES} percobaan. Angka rahasia adalah ${randomNumber}. 😢`);
      setGameOver(true);
    } else if (userGuess < randomNumber) {
      setMessage('Terlalu kecil! Coba lagi. 👇');
    } else {
      setMessage('Terlalu besar! Coba lagi. 👆');
    }

    setGuess('');
  };
  
  // Menangani perubahan input
  const handleGuessChange = (e: ChangeEvent<HTMLInputElement>) => {
    setGuess(e.target.value);
  }

  // Fungsi untuk memulai permainan baru
  const resetGame = () => {
    setRandomNumber(generateRandomNumber());
    setGuess('');
    setAttempts(0);
    setGameOver(false);
    setMessage(`Permainan baru dimulai! Masukkan angka antara ${MIN_NUMBER} dan ${MAX_NUMBER}.`);
  };

  return (
    // PERBAIKAN: Menggunakan styles.namaClass untuk CSS Module
    <div className={styles.numberGuessingGameContainer}> 
      <h1>Tebak Angka</h1>
      
      <p className={styles.gameMessage}>{message}</p>
      
      {!gameOver && (
        <form onSubmit={handleSubmit} className={styles.gameForm}>
          <input
            type="number"
            value={guess}
            onChange={handleGuessChange}
            disabled={gameOver}
            placeholder="Masukkan tebakan Anda..."
            min={MIN_NUMBER}
            max={MAX_NUMBER}
            required
            className={styles.gameInput}
          />
          <button type="submit" disabled={gameOver} className={styles.gameButton}>
            Tebak!
          </button>
        </form>
      )}

      <p className={styles.gameAttempts}>
        Percobaan: **{attempts}** / {MAX_GUESSES}
      </p>

      {(gameOver || attempts > 0) && (
        <button onClick={resetGame} className={styles.gameResetButton}>
          {gameOver ? 'Mulai Permainan Baru' : 'Ulangi Permainan'}
        </button>
      )}
    </div>
  );
}