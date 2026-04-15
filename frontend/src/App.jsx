import { Routes, Route, Link } from "react-router-dom";
import AddVehicle from "./components/AddVehicle";
import VehicleList from "./components/VehicleList";
import Dashboard from "./components/Dashboard";
import Home from "./components/Home";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
	const [theme, setTheme] = useState("dark");

	const toggleTheme = () => {
		setTheme(theme === "dark" ? "light" : "dark");
	};

	useEffect(() => {
		document.body.className = theme;
	}, [theme]);

	return (
		<div className={`app ${theme}`}>
			<div className="layout">
				{/* SIDEBAR */}
				<div className="sidebar">
					<h2>VMS</h2>
					<Link to="/">Home</Link>

					<Link to="/dashboard">Dashboard</Link>

					<Link to="/add">Add Vehicle</Link>

					<Link to="/vehicles">Vehicles</Link>
				</div>

				{/* MAIN CONTENT */}
				<div className="main">
					{/* TOP BAR */}
					<div className="top-bar">
						<h1>🚗 Vehicle Management System</h1>

						<button className="theme-toggle" onClick={toggleTheme}>
							{theme === "dark" ? "🌙" : "☀️"}
						</button>
					</div>

					{/* ROUTES */}
					<Routes>
						<Route path="/" element={<Home />} />

						<Route path="/dashboard" element={<Dashboard />} />

						<Route path="/add" element={<AddVehicle />} />

						<Route path="/vehicles" element={<VehicleList />} />
					</Routes>
				</div>
			</div>
		</div>
	);
}

export default App;