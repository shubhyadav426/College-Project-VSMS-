import { useEffect, useState } from "react";
import axios from "axios";


const Dashboard = () => {
	const [stats, setStats] = useState({
		total: 0,
		active: 0,
		inactive: 0,
	});

	useEffect(() => {
		axios
			.get("http://localhost:5000/api/vehicles/dashboard")
			.then((res) => setStats(res.data))
			.catch((err) => console.log(err));
	}, []);

	return (
		<div className="card">
			<h2>📊 Dashboard</h2>

			<div className="dashboard-grid">
				<div className="dash-card">
					<h3>Total Vehicles</h3>
					<p>{stats.total}</p>
				</div>

				<div className="dash-card active">
					<h3>Active</h3>
					<p>{stats.active}</p>
				</div>

				<div className="dash-card inactive">
					<h3>Inactive</h3>
					<p>{stats.inactive}</p>
				</div>
			</div>
		</div>
	);
};

export default Dashboard;
