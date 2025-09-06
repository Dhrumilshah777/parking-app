import { addSlot, removeSlot, fetchSlotes } from "./store";
import { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./App.css";

function App() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.slots);
  const [vehicle, setVehicle] = useState("");
  const [vehNumber, setVehNumber] = useState("");
  const [location, setLocation] = useState("");
  const [id, setId] = useState("");

  useEffect(() => {
    dispatch(fetchSlotes());
  }, [dispatch]);

  const handleAddVehicle = useCallback(() => {
    if (vehicle && vehNumber && location && id) {
      dispatch(addSlot({ vehicle, vehNumber, location, id }));
      setVehicle("");
      setVehNumber("");
      setLocation("");
      setId("");
    }
  }, [dispatch, vehicle, vehNumber, location, id]);

  return (
    <div
      style={{
        fontFamily: "Segoe UI, sans-serif",
        color: "#f5f5f5",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}>
      <header
        style={{
          background: "#009688",
          color: "white",
          padding: "20px",
          width: "85%",
          textAlign: "center",
          fontSize: "24px",
          borderRadius: "10px",
          marginLeft: "95px",
          fontWeight: "bold",
          letterSpacing: "1px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
        }}>
        Smart Parking System
      </header>

      <main
        style={{
          display: "grid",
          gridTemplateColumns: "600px 1fr",
          gap: "25px",
          padding: "100px",
          flex: 1,
        }}>
        <aside
          style={{
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
          }}>
          <h2 style={{ marginBottom: "15px", color: "#80cbc4" }}>Add New Slot</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <input
              placeholder="Vehicle Type"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              style={{
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid lightgray",
              }}/>
            <input
              placeholder="Vehicle Number"
              value={vehNumber}
              onChange={(e) => setVehNumber(e.target.value)}
              style={{
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid lightgray",
              }}/>
            <input
              placeholder="Parking Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid lightgray",
              }}/>
            <input
              placeholder="Parking ID"
              value={id}
              onChange={(e) => setId(e.target.value)}
              style={{
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid lightgray",
              }} />
            <button
              onClick={handleAddVehicle}
              style={{
                marginTop: "10px",
                padding: "12px",
                borderRadius: "8px",
                border: "none",
                background: "#009688",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "0.3s",
              }} >
              Add Slot
            </button>
          </div>
        </aside>

        <section
          style={{
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
          }}>
          <h2 style={{ marginBottom: "20px", color: "#80cbc4" }}>Parking Slots</h2>

          {status === "Loading" && <p style={{ color: "black" }}> Loading slots...</p>}
          {status === "Failed" && (<p style={{ color: "red" }}>Error: {error}</p> )}

          {status === "Success" && (
            <div style={{ display: "grid", gap: "15px" }}>
              {list.map((slot) => (
                <div
                  key={slot.id}   
                  style={{
                    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                    borderRadius: "10px",
                    padding: "15px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderLeft: "5px solid #009688",
                    color: "black",
                  }} >
                  <div>
                    <p style={{ margin: "5px 0", fontWeight: "500" }}>Vehicle : {slot.vehicle} </p>
                    <p style={{ margin: "3px 0", fontSize: "14px", fontWeight: "500" }}>Number : {slot.vehNumber}</p>
                    <p style={{ margin: "3px 0", fontSize: "14px", fontWeight: "500" }}> Location : {slot.location}</p>
                    <p style={{ margin: "3px 0", fontSize: "14px", fontWeight: "500" }}>ID : {slot.id} </p>
                  </div>
                  <button
                    onClick={() => dispatch(removeSlot(slot.id))}   
                    style={{
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "#d32f2f",
                      color: "#fff",
                      border: "none",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}> Remove
                  </button>
                </div>
              ))}

            </div>
          )}
        </section>
      </main>
    </div>
  );
}
export default App;
