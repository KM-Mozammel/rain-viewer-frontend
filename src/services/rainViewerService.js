const RAIN_VIEWER_API = "https://api.rainviewer.com/public/weather-maps.json";

export const getRadarFrames = async () => {
    try {
        const response = await fetch(RAIN_VIEWER_API);
        const data = await response.json();

        console.log("RainViewer API:", data);

        return {
            host: data.host,
            frames: data.radar.past
        };

    } catch (error) {
        console.error("RainViewer error:", error);

        return {
            host: "",
            frames: []
        };
    }
};