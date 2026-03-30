import { useEffect, useState } from "react";

const DEFAULT_LOCATION = {
    lat: 23.6850,
    lng: 90.3563,
};

const useUserLocation = () => {
    const [location, setLocation] = useState(DEFAULT_LOCATION);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const savedLocation = localStorage.getItem("userLocation");

        if (savedLocation) {
            setLocation(JSON.parse(savedLocation));
            setLoading(false);
            return;
        }

        if (!navigator.geolocation) {
            setLocation(DEFAULT_LOCATION);
            setLoading(false);
            setError("Geolocation not supported");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const loc = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                }

                setLocation(loc);
                localStorage.setItem("userLocation", JSON.stringify(loc));
                setLoading(false);
            },
            (err) => {
                setLocation(DEFAULT_LOCATION);
                setLoading(false);
                setError(err.message);
            }
        );
    }, []);

    return { loading, location, error };
};

export default useUserLocation;