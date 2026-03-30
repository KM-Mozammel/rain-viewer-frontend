# RainViewer Frontend

[![React](https://img.shields.io/badge/React-19.2.4-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0.1-646CFF.svg)](https://vitejs.dev/)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-green.svg)](https://leafletjs.com/)

A modern, interactive web application for viewing real-time rain radar data. Built with React and powered by the RainViewer API, this app provides an intuitive map interface to visualize precipitation patterns worldwide.

## Features

- **Interactive Map**: Navigate and zoom on a global map to explore rain data.
- **Real-time Data**: Displays current and forecasted rain radar information.
- **User Location Detection**: Automatically detects and centers the map on your location (with permission).
- **Responsive Design**: Optimized for desktop and mobile devices.
- **Fast Performance**: Built with Vite for quick development and optimized builds.

## Technologies Used

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Mapping Library**: Leaflet with React-Leaflet
- **Linting**: ESLint
- **Package Manager**: npm

## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/KM-Mozammel/rain-viewer-frontend.git
   cd rain-viewer-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`.

## Usage

- **View Rain Data**: The map will load with current rain radar overlays.
- **Navigate**: Use mouse or touch to pan and zoom the map.
- **Location**: Allow location access for automatic centering on your position.
- **Layers**: Toggle between different time frames and precipitation intensities.

## Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run lint` - Run ESLint for code quality checks
- `npm run preview` - Preview the production build locally

## Project Structure

```
src/
├── components/
│   └── MapView.jsx          # Main map component
├── hooks/
│   └── useUserLocation.js   # Custom hook for geolocation
├── services/
│   └── rainViewerService.js # API service for RainViewer data
├── App.jsx                  # Main app component
└── main.jsx                 # App entry point
```

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [RainViewer API](https://www.rainviewer.com/) for providing weather radar data
- [Leaflet](https://leafletjs.com/) for the mapping library
- [React](https://reactjs.org/) for the UI framework

## Screenshots

![alt text](image.png)

![alt text](image-1.png)
---

Built with ❤️ using React and Vite.
