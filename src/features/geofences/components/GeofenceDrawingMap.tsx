import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import "../styles/geofence-drawing-map.css";
import "../styles/geofence-drawing-map.css";
import { useEffect, useRef } from "react";
import * as L from "leaflet";
import "leaflet-draw";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import type { Coordinate } from "../types/geofence.types";

// import drawIcon from "leaflet-draw/dist/images/spritesheet.png";
// import drawIcon2x from "leaflet-draw/dist/images/spritesheet-2x.png";

L.drawLocal.draw.toolbar.buttons.polygon =
  "Draw a geofence polygon";

L.drawLocal.edit.toolbar.buttons.edit =
  "Edit geofence";

L.drawLocal.edit.toolbar.buttons.remove =
  "Delete geofence";

interface GeofenceDrawingMapProps {
	coordinates: Coordinate[];
	onCoordinatesChange: (coordinates: Coordinate[]) => void;
}

interface DrawCreatedEvent extends L.LeafletEvent {
	layer: L.Layer;
	layerType: string;
}

interface DrawEditedEvent extends L.LeafletEvent {
	layers: L.LayerGroup;
}

function DrawingControls({ onCoordinatesChange }: GeofenceDrawingMapProps) {
	const map = useMap();
	const callbackRef = useRef(onCoordinatesChange);
	const drawnItemsRef = useRef<L.FeatureGroup | null>(null);

	useEffect(() => {
		callbackRef.current = onCoordinatesChange;
	}, [onCoordinatesChange]);

	useEffect(() => {
		const drawnItems = new L.FeatureGroup();
		drawnItemsRef.current = drawnItems;
		map.addLayer(drawnItems);

		const drawControl = new L.Control.Draw({
			position: "topright",

			draw: {
				polygon: {
					allowIntersection: true,
					showArea: true,
					shapeOptions: {
						color: "#1976d2",
						fillColor: "#42a5f5",
						fillOpacity: 0.3,
					},
				},
				rectangle: false,
				circle: false,
				circlemarker: false,
				marker: false,
				polyline: false,
			},

			edit: {
				featureGroup: drawnItems,
				remove: true,
			},
		});

		map.addControl(drawControl);

		const updateCoordinates = (polygon: L.Polygon) => {
            const latLngs = polygon.getLatLngs()[0] as L.LatLng[];

            const coordinates: Coordinate[] = latLngs.map(
                ({ lat, lng }) => [lat, lng]
            );
            if (coordinates.length === 0) return;
            
            const first = coordinates[0];
            const last = coordinates[coordinates.length - 1];
            
            if (first[0] !== last[0] || first[1] !== last[1]) {
                coordinates.push([...first]);
            }
            if (coordinates.length < 4) return;

            callbackRef.current(coordinates);
        };

		const handleCreated = (event: L.LeafletEvent) => {
			const drawEvent = event as DrawCreatedEvent;

			if (!(drawEvent.layer instanceof L.Polygon)) return;

			drawnItems.clearLayers();
			drawnItems.addLayer(drawEvent.layer);

			updateCoordinates(drawEvent.layer);
		};

		const handleEdited = (event: L.LeafletEvent) => {
			const editEvent = event as DrawEditedEvent;

			editEvent.layers.eachLayer((layer) => {
				if (layer instanceof L.Polygon) {
					updateCoordinates(layer);
				}
			});
		};

		const handleDeleted = () => {
			callbackRef.current([]);
		};

		map.on(L.Draw.Event.CREATED, handleCreated);
		map.on(L.Draw.Event.EDITED, handleEdited);
		map.on(L.Draw.Event.DELETED, handleDeleted);

		return () => {
			map.off(L.Draw.Event.CREATED, handleCreated);
			map.off(L.Draw.Event.EDITED, handleEdited);
			map.off(L.Draw.Event.DELETED, handleDeleted);
			map.removeControl(drawControl);
			map.removeLayer(drawnItems);
		};
	}, [map]);

	return null;
}

export default function GeofenceDrawingMap({
	coordinates,
	onCoordinatesChange,
}: GeofenceDrawingMapProps) {
	return (
		<MapContainer
            center={[12.9716, 77.5946]}
            zoom={13}
            zoomControl={true}
            style={{
                height: "500px",
                width: "100%",
                borderRadius: "12px",
                border: "1px solid #e0e0e0",
                zIndex: 0,
            }}
        >
			<TileLayer
				attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
				url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
			/>

			<DrawingControls
				coordinates={coordinates}
				onCoordinatesChange={onCoordinatesChange}
			/>
		</MapContainer>
	);
}
