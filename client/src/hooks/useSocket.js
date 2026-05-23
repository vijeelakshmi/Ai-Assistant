import { useEffect, useState } from 'react';
import { getSocket } from '../services/socket';

export const useSocket = (event, handler) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const s = getSocket();
    setSocket(s);
    if (s && event && handler) {
      s.on(event, handler);
    }
    return () => {
      if (s && event && handler) {
        s.off(event, handler);
      }
    };
  }, [event, handler]);

  return socket;
};