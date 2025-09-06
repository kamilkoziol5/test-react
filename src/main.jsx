import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './COMPONENTS/APP/App.jsx';

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<App />
	</StrictMode>
);
