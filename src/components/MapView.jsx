import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import useUserLocation from "../hooks/useUserLocation";
import { getRadarFrames } from "../services/rainViewerService";

const MapView = () => {
    const { loading, location, error } = useUserLocation();
    const [radarFrame, setRadarFrame] = useState(null);
    const [radarHost, setRadarHost] = useState(null);

    useEffect(() => {
        const fetchRadar = async () => {
            const radarData = await getRadarFrames();

            if (radarData.frames.length > 0) {

                const latestFrame =
                    radarData.frames[radarData.frames.length - 1];

                setRadarFrame(latestFrame.path);
                setRadarHost(radarData.host);
            }
        };

        fetchRadar();
    }, []);

    if (loading) return <p>Loading location...</p>;

    return (
        <div style={{ position: "relative" }}>
            {error && (
                <div style={{
                    position: "absolute",
                    top: 10,
                    left: 50,
                    background: "white",
                    padding: "8px",
                    borderRadius: "6px",
                    zIndex: 1000
                }}>
                    {error} — Showing Bangladesh
                </div>
            )}

            <MapContainer
                center={[location.lat, location.lng]}
                zoom={5}
                minZoom={3}
                maxZoom={10}
                scrollWheelZoom={true}
                style={{ height: '100vh', width: "100%" }}
            >
                {/* Map Layer */}
                <TileLayer
                    attribution='© OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Rain Layer */}
                {radarFrame && radarHost && (
                    <TileLayer
                        key={radarFrame}
                        url={`${radarHost}${radarFrame}/256/{z}/{x}/{y}/3/1_1.png`}
                        opacity={0.6}
                        maxZoom={10}
                        minZoom={3}
                    />
                )}

                <Marker position={[location.lat, location.lng]}>
                    <Popup>
                        {error ? "Bangladesh (Default Location)" : "My Location"}
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    );
};

export default MapView;