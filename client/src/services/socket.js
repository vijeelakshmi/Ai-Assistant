import { io } from 'socket.io-client';

let socket;

export const initSocket = (token) => {
  socket = io(import.meta.env.VITE_SOCKET_URL, {   
    auth: { token },
    transports: ['websocket'],
  });
  return socket;
};

export const getSocket = () => socket;