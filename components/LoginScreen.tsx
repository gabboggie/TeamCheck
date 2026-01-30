
import React, { useState } from 'react';
import { Friend } from '../types';

interface LoginScreenProps {
  friends: Friend[];
  onLogin: (password: string, userName: Friend) => boolean;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ friends, onLogin }) => {
  const [password, setPassword] = useState('');
  const [selectedFriend, setSelectedFriend] = useState<Friend>(friends[0]);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const isLoggedIn = onLogin(password, selectedFriend);
    if (!isLoggedIn) {
      setError('Contraseña incorrecta. ¡Inténtalo de nuevo!');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-yellow-200 via-emerald-300 to-green-200 p-4">
      <div className="w-full max-w-sm bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
        <div className="text-center">
            <h1 className="text-5xl font-extrabold text-gray-700">Team</h1>
            <h2 className="text-6xl font-extrabold text-emerald-500 -mt-4">Check</h2>
        </div>
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label htmlFor="user-select" className="block text-sm font-medium text-gray-600">¿Quién eres?</label>
            <select
              id="user-select"
              value={selectedFriend}
              onChange={(e) => setSelectedFriend(e.target.value as Friend)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-md"
            >
              {friends.map((friend) => (
                <option key={friend} value={friend}>
                  {friend}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="password-input" className="block text-sm font-medium text-gray-600">Contraseña Secreta</label>
            <input
              id="password-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
              placeholder="**********"
            />
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-lg text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transform hover:translate-y-[-2px] transition-all duration-200"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
