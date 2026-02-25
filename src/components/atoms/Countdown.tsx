import React, { useState, useEffect } from 'react';

interface CountdownProps {
  endDate: Date;
  onExpired?: () => void;
  showIntensity?: boolean;
  className?: string;
}

export const Countdown: React.FC<CountdownProps> = ({
  endDate,
  onExpired,
  showIntensity = true,
  className = '',
}) => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    expired: boolean;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: false });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const distance = new Date(endDate).getTime() - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: true });
        onExpired?.();
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / 1000 / 60) % 60),
        seconds: Math.floor((distance / 1000) % 60),
        expired: false,
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [endDate, onExpired]);

  // Color intensity based on time remaining
  const getColorIntensity = () => {
    const totalHours = timeLeft.days * 24 + timeLeft.hours;
    if (totalHours <= 1) return 'text-red-900';
    if (totalHours <= 24) return 'text-red-700';
    return 'text-red-600';
  };

  if (timeLeft.expired) {
    return (
      <div className={`font-bold text-gray-500 text-xl ${className}`}>
        Oferta expirada
      </div>
    );
  }

  return (
    <div
      className={`font-bold text-2xl md:text-3xl ${
        showIntensity ? getColorIntensity() : 'text-red-600'
      } ${className}`}
      role="timer"
      aria-live="polite"
    >
      {timeLeft.days} dias | {String(timeLeft.hours).padStart(2, '0')} horas |{' '}
      {String(timeLeft.minutes).padStart(2, '0')} min
    </div>
  );
};
