import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebase";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Default Marker Fix
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// -----------------------
// Custom Status Icons
// -----------------------

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const orangeIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const greenIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// -----------------------

function ChangeView({ center }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, 14);
  }, [center, map]);

  return null;
}

export default function LiveMap() {
  const [reports, setReports] = useState([]);

  const [center, setCenter] = useState([
    19.076,
    72.8777,
  ]);

  useEffect(() => {

    if (navigator.geolocation) {

      navigator.geolocation.getCurrentPosition(

        (position) => {

          setCenter([
            position.coords.latitude,
            position.coords.longitude,
          ]);

        },

        () => {}

      );

    }

  }, []);

  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setReports(data);

      }
    );

    return () => unsubscribe();

  }, []);  return (
    <div className="glass-card p-6 fade-up">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-3xl glow-title">
            📍 Live Complaint Map
          </h2>

          <p className="text-gray-400 mt-2">
            Real-time complaint locations across the city
          </p>

        </div>

        <div className="text-sm text-gray-300 bg-slate-800 px-4 py-2 rounded-xl">

          Total Reports :
          <span className="text-cyan-400 font-bold ml-2">
            {reports.length}
          </span>

        </div>

      </div>

      <MapContainer
        center={center}
        zoom={14}
        scrollWheelZoom={true}
        style={{
          height: "600px",
          width: "100%",
          borderRadius: "18px",
        }}
      >

        <ChangeView center={center} />

        <TileLayer
          attribution="OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {reports.map((report) => {

          if (
            !report.latitude ||
            !report.longitude
          )
            return null;

          let markerIcon = redIcon;

          if (report.status === "Resolved") {
            markerIcon = greenIcon;
          }

          else if (
            report.status === "In Progress"
          ) {
            markerIcon = orangeIcon;
          }

          return (

            <Marker
              key={report.id}
              position={[
                report.latitude,
                report.longitude,
              ]}
              icon={markerIcon}
            >

              <Popup>

                <div className="w-64">

                  <h3 className="text-xl font-bold text-blue-600">

                    {report.title}

                  </h3>

                  <hr className="my-3"/>

                  <p>

                    <strong>🆔 Report ID:</strong>

                    <br/>

                    {report.reportId || "N/A"}

                  </p>

                  <p className="mt-2">

                    <strong>📂 Category:</strong>

                    <br/>

                    {report.category}

                  </p>

                  <p className="mt-2">

                    <strong>⚡ Priority:</strong>

                    <br/>

                    {report.priority}

                  </p>

                  <p className="mt-2">

                    <strong>🏢 Department:</strong>

                    <br/>

                    {report.department}

                  </p>

                  <p className="mt-2">

                    <strong>🚦 Status:</strong>

                    <br/>

                    {report.status}

                  </p>

                  <p className="mt-2">

                    <strong>🚨 Severity:</strong>

                    <br/>

                    {report.severity}

                  </p>

                  <p className="mt-2">

                    <strong>📧 Citizen Email:</strong>

                    <br/>

                    {report.email || "Not Available"}

                  </p>

                </div>

              </Popup>

            </Marker>

          );

        })}

      </MapContainer>

      <div className="flex flex-wrap gap-6 mt-6 justify-center">

        <div className="flex items-center gap-2">

          <div className="w-4 h-4 rounded-full bg-red-600"></div>

          <span className="text-gray-300">
            Pending
          </span>

        </div>

        <div className="flex items-center gap-2">

          <div className="w-4 h-4 rounded-full bg-orange-500"></div>

          <span className="text-gray-300">
            In Progress
          </span>

        </div>

        <div className="flex items-center gap-2">

          <div className="w-4 h-4 rounded-full bg-green-600"></div>

          <span className="text-gray-300">
            Resolved
          </span>

        </div>

      </div>

    </div>
  );
}