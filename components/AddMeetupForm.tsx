
import React, { useState, useEffect } from 'react';
import { Friend, Meetup, MeetupReason } from '../types';

interface AddMeetupFormProps {
  currentUser: Friend;
  friends: Friend[];
  onSave: (meetupData: Omit<Meetup, 'id' | 'creator'>) => void;
  onCancel: () => void;
  initialData?: Meetup | null;
}

const AddMeetupForm: React.FC<AddMeetupFormProps> = ({ currentUser, friends, onSave, onCancel, initialData }) => {
  const isEditMode = !!initialData;
  
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);
  const [location, setLocation] = useState(initialData?.location || '');
  const [reason, setReason] = useState<MeetupReason>(initialData?.reason || MeetupReason.General);
  const [hasGuest, setHasGuest] = useState(!!initialData?.guest);
  const [guestName, setGuestName] = useState(initialData?.guest || '');
  
  const availableWitnesses = friends.filter(f => f !== currentUser);
  const [witness, setWitness] = useState<Friend>(initialData?.witness || availableWitnesses[0]);

  useEffect(() => {
    if (initialData) {
      setDate(initialData.date);
      setLocation(initialData.location);
      setReason(initialData.reason);
      setWitness(initialData.witness);
      setHasGuest(!!initialData.guest);
      setGuestName(initialData.guest || '');
    }
  }, [initialData]);

  const canSubmit = date && location && reason && witness && (!hasGuest || guestName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    
    const meetupPayload: Omit<Meetup, 'id' | 'creator' | 'guest'> & { guest?: string } = {
      date,
      location,
      reason,
      witness,
    };

    if (hasGuest && guestName) {
      meetupPayload.guest = guestName;
    }

    onSave(meetupPayload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700">Fecha</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            required
          />
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700">Lugar</label>
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Ej. Casa de Ana"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            required
          />
        </div>
        <div>
          <label htmlFor="reason" className="block text-sm font-medium text-gray-700">Motivo</label>
          <select
            id="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value as MeetupReason)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
          >
            {Object.values(MeetupReason).map(reasonValue => (
              <option key={reasonValue} value={reasonValue}>{reasonValue}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="witness" className="block text-sm font-medium text-gray-700">Testigo (¡Valida el sello!)</label>
          <select
            id="witness"
            value={witness}
            onChange={(e) => setWitness(e.target.value as Friend)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
          >
            {availableWitnesses.map(friend => (
              <option key={friend} value={friend}>{friend}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="pt-2 space-y-3">
        <div className="flex items-center">
          <input
            id="hasGuest"
            type="checkbox"
            checked={hasGuest}
            onChange={(e) => {
                setHasGuest(e.target.checked);
                if (!e.target.checked) {
                    setGuestName('');
                }
            }}
            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label htmlFor="hasGuest" className="ml-2 block text-sm font-medium text-gray-700">
            ¿Alguien más se unió?
          </label>
        </div>
        {hasGuest && (
          <div>
            <label htmlFor="guestName" className="block text-sm font-medium text-gray-700">¿Quién?</label>
            <input
              type="text"
              id="guestName"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Nombre del invitado"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              required
            />
          </div>
        )}
      </div>

      <div className="flex justify-end pt-2 gap-4">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex justify-center py-2 px-6 border border-gray-300 shadow-sm text-lg font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex justify-center py-2 px-6 border border-transparent shadow-lg text-lg font-medium rounded-full text-white bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all transform hover:scale-105"
        >
          {isEditMode ? 'Actualizar Check-in' : 'Validar Encuentro'}
        </button>
      </div>
    </form>
  );
};

export default AddMeetupForm;
