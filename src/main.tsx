import ReactDOM from "react-dom/client";
import App from "./App";
import React from "react";
import pokeballs from './assets/pokeballs.jpg';

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
	<React.StrictMode>
		<div className="min-h-screen" style={{ backgroundImage: `url(${pokeballs})`, backgroundSize: '60%' }}>
			<App />
		</div>
	</React.StrictMode>
);
