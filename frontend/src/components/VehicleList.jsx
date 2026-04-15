import axios from "axios";
import { useEffect, useState } from "react";


function VehicleList() {
	const [vehicles, setVehicles] = useState([]);

	useEffect(() => {
        axios
					.get("http://localhost:5000/api/vehicles")
					.then((res) => setVehicles(res.data));
		fetchVehicles();
	}, []);

	const fetchVehicles = async () => {
		const res = await axios.get("http://localhost:5000/api/vehicles");
		setVehicles(res.data);
	};

    const deleteVehicle = async (id) => {
			await axios.delete(`http://localhost:5000/api/vehicles/${id}`);
			window.location.reload();
		};


	return (
		<div className="card">
			<h2>Vehicle List</h2>

			<div className="vehicle-list">
				{vehicles.map((v) => (
					<div className="vehicle-card" key={v._id}>
						<h3>{v.vehicleName}</h3>
						<p>
							<b>Number:</b> {v.vehicleNumber}
						</p>
						<p>
							<b>Model:</b> {v.model}
						</p>
						<p>
							<b>Type:</b> {v.type}
						</p>
						<span className="status">{v.status}</span>
						<button className="delete-btn" onClick={() => deleteVehicle(v._id)}>
							Delete
						</button>

						<select
							onChange={async (e) => {
								await axios.put(`http://localhost:5000/api/vehicles/${v._id}`, {
									status: e.target.value,
								});
								window.location.reload();
							}}>
							<option>Available</option>
							<option>In Service</option>
							<option>Sold</option>
						</select>
					</div>
				))}
			</div>
		</div>
	);
}



export default VehicleList;
