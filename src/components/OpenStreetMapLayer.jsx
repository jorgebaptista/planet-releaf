import { TileLayer } from "react-leaflet";

/** Render the shared base map with linked contributor attribution. */
export default function OpenStreetMapLayer() {
    return (
        <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
    );
}
