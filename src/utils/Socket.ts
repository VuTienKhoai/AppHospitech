import {io, Socket} from 'socket.io-client';
import {APP_URL} from '../constants/Url';

export const socket: Socket = io('https://medpro.hopitech.xyz', {
  transports: ['websocket'],
  autoConnect: false,
});
