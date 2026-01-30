
import React, { useState, useEffect, useCallback } from 'react';
import { collection, getDocs, addDoc, query, orderBy, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import LoginScreen from './components/LoginScreen';
import PassportScreen from './components/PassportScreen';
import { Friend, Meetup } from './types';
import { FRIENDS, PASSWORD } from './constants';
import { db } from './firebase';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<Friend | null>(null);
  const [meetups, setMeetups] = useState<Meetup[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchMeetups = useCallback(async () => {
    setIsLoading(true);
    try {
      const meetupsCollection = collection(db, 'meetups');
      const q = query(meetupsCollection, orderBy('date', 'desc'));
      const querySnapshot = await getDocs(q);
      const meetupsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Meetup));
      setMeetups(meetupsData);
    } catch (error) {
      console.error("Error fetching meetups from Firestore: ", error);
      setMeetups([]); // Set to empty array on error
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  useEffect(() => {
    if (isAuthenticated) {
      fetchMeetups();
    }
  }, [isAuthenticated, fetchMeetups]);

  const handleLogin = (password: string, userName: Friend) => {
    if (password === PASSWORD) {
      setIsAuthenticated(true);
      setCurrentUser(userName);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setMeetups([]);
  };

  const handleAddMeetup = useCallback(async (newMeetup: Omit<Meetup, 'id' | 'creator'>) => {
    if (!currentUser) return;

    try {
        const meetupData = {
          ...newMeetup,
          creator: currentUser,
        };
      const docRef = await addDoc(collection(db, 'meetups'), meetupData);
      setMeetups(prevMeetups => [{ id: docRef.id, ...meetupData }, ...prevMeetups]);
    } catch (error) {
      console.error("Error adding meetup to Firestore: ", error);
    }
  }, [currentUser]);

  const handleUpdateMeetup = useCallback(async (meetupId: string, updatedData: Omit<Meetup, 'id' | 'creator'>) => {
     if (!currentUser) return;
     try {
        const meetupRef = doc(db, 'meetups', meetupId);
        await updateDoc(meetupRef, { ...updatedData });
        setMeetups(prevMeetups => prevMeetups.map(m => m.id === meetupId ? { ...m, ...updatedData } : m));
     } catch (error) {
        console.error("Error updating meetup: ", error);
     }
  }, [currentUser]);

  const handleDeleteMeetup = useCallback(async (meetupId: string) => {
    if(window.confirm('¿Estás seguro de que quieres borrar este check-in? Esta acción no se puede deshacer.')) {
        try {
            await deleteDoc(doc(db, 'meetups', meetupId));
            setMeetups(prevMeetups => prevMeetups.filter(m => m.id !== meetupId));
        } catch (error) {
            console.error("Error deleting meetup: ", error);
        }
    }
  }, []);

  return (
    <div className="bg-amber-50 min-h-screen text-gray-800">
      {isAuthenticated && currentUser ? (
        <PassportScreen
          currentUser={currentUser}
          meetups={meetups}
          onAddMeetup={handleAddMeetup}
          onUpdateMeetup={handleUpdateMeetup}
          onDeleteMeetup={handleDeleteMeetup}
          onLogout={handleLogout}
          friends={FRIENDS}
          isLoading={isLoading}
        />
      ) : (
        <LoginScreen friends={FRIENDS} onLogin={handleLogin} />
      )}
    </div>
  );
};

export default App;
