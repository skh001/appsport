import { useState } from 'react';
import Navigation from './components/Navigation';
import WorkoutProgram from './components/WorkoutProgram';
import RestTimer from './components/RestTimer';
import MusicPlaylists from './components/MusicPlaylists';
import Messages from './components/Messages';
import TaskLists from './components/TaskLists';
import Contact from './components/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('workout');

  const renderPage = () => {
    switch (currentPage) {
      case 'workout':
        return <WorkoutProgram />;
      case 'timer':
        return <RestTimer />;
      case 'music':
        return <MusicPlaylists />;
      case 'messages':
        return <Messages />;
      case 'tasks':
        return <TaskLists />;
      case 'contact':
        return <Contact />;
      default:
        return <WorkoutProgram />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {renderPage()}
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;
