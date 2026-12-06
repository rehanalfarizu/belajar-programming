import { createRoot } from 'react-dom/client';
import { AgendaApp } from './aplikasi';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Titik masuk tidak ada');
createRoot(root).render(<AgendaApp />);
