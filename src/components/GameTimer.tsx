import React, { useEffect, useState } from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { updateTime } from '../store/gameSlice';
import { GameStatus } from '../types';

const GameTimer: React.FC = () => {
  const dispatch = useAppDispatch();
  const { status, elapsedTime } = useAppSelector(state => state.game);
  const [localTime, setLocalTime] = useState(elapsedTime);

  useEffect(() => {
    setLocalTime(elapsedTime);
  }, [elapsedTime]);

  useEffect(() => {
    if (status !== GameStatus.IN_PROGRESS) {
      return;
    }

    const interval = setInterval(() => {
      setLocalTime(prev => {
        const newTime = prev + 1;
        dispatch(updateTime(newTime));
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [status, dispatch]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-blue-100 text-blue-900 px-6 py-3 rounded-lg shadow-md">
      <div className="text-sm font-medium">Time Elapsed</div>
      <div className="text-2xl font-bold font-mono">{formatTime(localTime)}</div>
    </div>
  );
};

export default GameTimer;
