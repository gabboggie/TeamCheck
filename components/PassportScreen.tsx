
import React, { useState } from 'react';
import { Friend, Meetup } from '../types';
import AddMeetupForm from './AddMeetupForm';
import Stamp from './Stamp';

interface PassportScreenProps {
  currentUser: Friend;
  friends: Friend[];
  meetups: Meetup[];
  onAddMeetup: (newMeetup: Omit<Meetup, 'id' | 'creator'>) => void;
  onUpdateMeetup: (meetupId: string, updatedData: Omit<Meetup, 'id' | 'creator'>) => void;
  onDeleteMeetup: (meetupId: string) => void;
  onLogout: () => void;
  isLoading: boolean;
}

const PassportScreen: React.FC<PassportScreenProps> = ({ 
    currentUser, 
    friends, 
    meetups, 
    onAddMeetup, 
    onUpdateMeetup,
    onDeleteMeetup,
    onLogout, 
    isLoading 
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingMeetup, setEditingMeetup] = useState<Meetup | null>(null);
  const [filterMode, setFilterMode] = useState<'all' | 'mine'>('all');

  const handleEdit = (meetup: Meetup) => {
    setEditingMeetup(meetup);
    setShowForm(false);
  };

  const handleSaveEdit = (updatedData: Omit<Meetup, 'id' | 'creator'>) => {
    if (editingMeetup) {
      onUpdateMeetup(editingMeetup.id, updatedData);
      setEditingMeetup(null);
    }
  };

  const handleSaveNew = (newData: Omit<Meetup, 'id' | 'creator'>) => {
    onAddMeetup(newData);
    setShowForm(false);
  }

  const filteredMeetups = filterMode === 'mine'
    ? meetups.filter(meetup => meetup.creator === currentUser)
    : meetups;

  return (
    <div className="p-4 sm:p-8">
      <header className="flex justify-between items-center mb-8">
         <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-700">Team Check de {currentUser}</h1>
            <p className="text-gray-500">¡Registrando los check-ins del equipo!</p>
        </div>
        <button
          onClick={onLogout}
          className="bg-red-400 text-white py-2 px-4 rounded-lg shadow-md hover:bg-red-500 transition-colors"
        >
          Salir
        </button>
      </header>

      <div className="mb-8 p-6 bg-white/70 backdrop-blur-sm rounded-xl shadow-lg">
        <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-700">Registrar un Nuevo Check-in</h2>
            <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingMeetup(null);
            }}
            className="bg-yellow-400 text-yellow-900 font-bold py-2 px-4 rounded-full shadow-md hover:bg-yellow-500 transition-all transform hover:rotate-6"
            >
            {showForm ? 'Cerrar' : 'Añadir Check-in +'}
            </button>
        </div>
        {showForm && !editingMeetup && (
            <div className="mt-6">
                 <AddMeetupForm 
                    currentUser={currentUser} 
                    friends={friends} 
                    onSave={handleSaveNew}
                    onCancel={() => setShowForm(false)}
                />
            </div>
        )}
      </div>

      {editingMeetup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-2xl">
                <h2 className="text-2xl font-bold text-gray-700 mb-6">Editando Check-in</h2>
                <AddMeetupForm 
                    currentUser={currentUser}
                    friends={friends}
                    initialData={editingMeetup}
                    onSave={handleSaveEdit}
                    onCancel={() => setEditingMeetup(null)}
                />
            </div>
        </div>
      )}

      <main>
        <h2 className="text-4xl font-extrabold text-center mb-4 text-gray-600">Galería de Check-ins</h2>
        
        <div className="flex justify-center mb-8 gap-2">
          <button
            onClick={() => setFilterMode('all')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
              filterMode === 'all'
                ? 'bg-emerald-500 text-white shadow'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setFilterMode('mine')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
              filterMode === 'mine'
                ? 'bg-emerald-500 text-white shadow'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Mis Check-ins
          </button>
        </div>

        {isLoading ? (
            <div className="text-center py-16">
                <p className="text-2xl text-gray-500 animate-pulse">Cargando check-ins...</p>
            </div>
        ) : filteredMeetups.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredMeetups.map((meetup, index) => (
              <Stamp 
                key={meetup.id} 
                meetup={meetup} 
                index={index}
                currentUser={currentUser}
                onEdit={handleEdit}
                onDelete={onDeleteMeetup}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-8 bg-white/50 rounded-lg shadow-inner">
             {filterMode === 'mine' ? (
              <>
                <p className="text-2xl text-gray-500">¡Aún no has registrado ningún check-in!</p>
                <p className="mt-2 text-gray-400">Usa el botón "Añadir Check-in" para crear tu primer sello.</p>
              </>
            ) : (
              <>
                <p className="text-2xl text-gray-500">¡No hay check-ins registrados!</p>
                <p className="mt-2 text-gray-400">Usa el botón "Añadir Check-in" para registrar su primer encuentro.</p>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default PassportScreen;