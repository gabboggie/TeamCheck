
import React from 'react';
import { Meetup, MeetupReason, Friend } from '../types';

interface StampProps {
  meetup: Meetup;
  index: number;
  currentUser: Friend;
  onEdit: (meetup: Meetup) => void;
  onDelete: (meetupId: string) => void;
}

const Stamp: React.FC<StampProps> = ({ meetup, index, currentUser, onEdit, onDelete }) => {
  const { reason, date, location, creator, witness, guest } = meetup;

  const getStampStyle = () => {
    switch (reason) {
      case MeetupReason.Dinner:
        return {
          bgColor: 'bg-yellow-200',
          borderColor: 'border-yellow-500',
          textColor: 'text-yellow-800',
          shape: 'rounded-full',
          icon: '🍴',
          title: 'Foodie Night',
        };
      case MeetupReason.Birthday:
        return {
          bgColor: 'bg-orange-200',
          borderColor: 'border-orange-500',
          textColor: 'text-orange-800',
          shape: 'rounded-lg',
          icon: '🎂',
          title: 'Level Up!',
        };
      case MeetupReason.Christmas:
        return {
          bgColor: 'bg-green-200',
          borderColor: 'border-green-600',
          textColor: 'text-green-900',
          shape: 'rounded-2xl',
          icon: '🎄',
          title: 'Ho Ho Home',
        };
      case MeetupReason.General:
      default:
        return {
          bgColor: 'bg-blue-200',
          borderColor: 'border-blue-500',
          textColor: 'text-blue-800',
          shape: 'rounded-md',
          icon: '💬',
          title: 'Visto & Validado',
        };
    }
  };

  const style = getStampStyle();
  const rotation = ['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-2'];
  const randomRotation = rotation[index % rotation.length];

  const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).replace('.', '');

  return (
    <div className={`relative p-4 h-64 w-full flex flex-col justify-between items-center text-center 
                   ${style.bgColor} ${style.borderColor} ${style.textColor} ${style.shape}
                   border-4 border-dashed shadow-lg transform transition-transform duration-300 hover:scale-110 hover:shadow-2xl ${randomRotation}`}>
      
      {creator === currentUser && (
        <div className="absolute top-2 right-2 flex gap-2">
            <button onClick={() => onEdit(meetup)} className="p-1 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>
            </button>
            <button onClick={() => onDelete(meetup.id)} className="p-1 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            </button>
        </div>
      )}

      <div className="w-full pt-4">
        <div className="flex justify-center items-center gap-2">
            <span className="text-4xl">{style.icon}</span>
            <h3 className="font-extrabold text-2xl uppercase tracking-wider">{style.title}</h3>
        </div>
        <p className="text-sm font-bold uppercase">{formattedDate}</p>
      </div>

      <div className="my-2">
        <p className="text-xl font-bold">{location}</p>
      </div>

      <div className="text-xs w-full border-t-2 border-dashed pt-2 ${style.borderColor} opacity-80">
        <p>Registrado por: <strong>{creator}</strong></p>
        <p>Testigo: <strong>{witness}</strong></p>
        {guest && <p>+ Invitado: <strong>{guest}</strong></p>}
      </div>
    </div>
  );
};

export default Stamp;
