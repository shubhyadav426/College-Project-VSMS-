import { Link } from "react-router-dom";

function Home() {
	return (
		<div className="home-card">
			<h1>🚗 Vehicle Service Management System</h1>

			<p className="home-desc">
				Welcome to the Vehicle Service Management System. This application helps
				manage vehicles, track service status, and maintain vehicle records
				efficiently.
			</p>

			<div className="job-card">
				<h2>📋 Welcome  To Throne VSMS ! </h2>

				<p>
					<b>Project:</b> Vehicle Service Management System
				</p>
				<p>
					<b>Developer:</b> Shubham Yadav , Shikha Singh and Shalu Singh 
				</p>
				<p>
					<b>Course:</b> BCA
				</p>
				<p>
					<b>University:</b> Integral University
				</p>
				<p>
					<b>Technology:</b> MERN Stack
				</p>
			</div>

			<div className="home-buttons">
				<Link to="/dashboard">
					<button className="home-btn">Go to Dashboard</button>
				</Link>

				<Link to="/add">
					<button className="home-btn">Add Vehicle</button>
				</Link>
			</div>
		</div>
	);
}

export default Home;
