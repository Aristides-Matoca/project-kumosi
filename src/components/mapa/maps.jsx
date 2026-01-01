import React, { useState, useEffect } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import MarkIcon from '../../img/other/mark-icon.png'

const Mapa = ({ centralPosition, markPosition, zoom }) => {
    const [position, setPosition] = useState(null)

    useEffect(() => {
        if (markPosition !== null) {
            setPosition(markPosition)
        } else {
            const pos = {
                lat: -8.923515921959584,
                lng: 13.182964924218576,
            };
            setPosition(pos)
        }
    }, [setPosition])

    const mapStyles = {
        height: '100%',
        width: '100%',
        borderRadius: '8px 0 0 8px'
    };

    const markerOptions = { icon: { url: MarkIcon } };

    const [selected, setSelected] = useState(null);

    const onSelect = item => {
        setSelected(item);
    }

    //Vai fazer com que o mapa seja recarregado sempre
    const [map, setMap] = useState(null);

    const onLoad = React.useCallback(function callback(map) {
        setMap(map);
    }, []);

    const onUnmount = React.useCallback(function callback(map) {
        setMap(null);
    }, []);

    /*const location = useLocation();
    useEffect(() => {
        window.location.reload();
    }, [location.pathname]);*/

    return (
        <LoadScript googleMapsApiKey="AIzaSyA8gEDLkGgSkgPFsUqMl_BSrHbM2QxHh4E">

            <GoogleMap mapContainerStyle={mapStyles} zoom={zoom} center={centralPosition} onLoad={onLoad} onUnmount={onUnmount}>

                <Marker
                    position={position}
                    icon={markerOptions.icon}
                    label="Meu Marcador"
                    onClick={() => onSelect(position)}
                />

                {selected && (
                    <InfoWindow position={selected} clickable={true} onCloseClick={() => setSelected(null)}>
                        <p>Informações do local marcado!</p>
                    </InfoWindow>
                )}
            </GoogleMap>
        </LoadScript>
    );
};

export default Mapa;
