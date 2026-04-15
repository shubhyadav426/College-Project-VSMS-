import axios from "axios";
import { useState } from "react";

function AddVehicle() {
	const [data, setData] = useState({
		vehicleNumber: "",
		vehicleName: "",
		model: "",
		type: "",
	});

	const submitHandler = async (e) => {
		e.preventDefault();
		await axios.post("http://localhost:5000/api/vehicles", data);
		alert("Vehicle Added");
            window.location.reload();
	};


	return (
		<div className="card">
			<h2>Add Vehicle</h2>

			<form onSubmit={submitHandler} className="form">
				<input
					placeholder="Vehicle Number"
					onChange={(e) => setData({ ...data, vehicleNumber: e.target.value })}
				/>
				<input
					placeholder="Vehicle Name"
					onChange={(e) => setData({ ...data, vehicleName: e.target.value })}
				/>
				<input
					placeholder="Model"
					onChange={(e) => setData({ ...data, model: e.target.value })}
				/>
				<input
					placeholder="Type"
					onChange={(e) => setData({ ...data, type: e.target.value })}
				/>

				<button>Add Vehicle</button>
			</form>
		</div>
	);
}

export default AddVehicle;

