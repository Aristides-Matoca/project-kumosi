import React, { useEffect, useState } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';

const containerStyle = {
  width: '100vw',
  height: '100vh',
};

const hotels = [
  // Array of hotel objects with id, name, latitude, longitude, and price
  // Add more hotels as needed
  { id: 1, name: 'Sala de reunão', lat: -8.8275, lng: 13.0431, price: 5000 },
  { id: 2, name: 'Sala de reunão', lat: -8.8375, lng: 14.2331, price: 7000 },
  { id: 3, name: 'Sala de reunão', lat: -8.8175, lng: 13.3231, price: 8000 },
  { id: 4, name: 'Sala de reunão', lat: -8.808594884855273, lng: 13.342309268571828, price: 6000 },
  { id: 5, name: 'Auditório', lat: -8.8225, lng: 14.2321, price: 5500 },
  { id: 6, name: 'Auditório', lat: -8.817631531518073, lng: 13.291896776770663, price: 6500 },
  { id: 7, name: 'Auditório', lat: -8.8025, lng: 16.2121, price: 7500 },
  { id: 8, name: 'Coworking', lat: -8.8275, lng: 14.6421, price: 4500 },
  { id: 9, name: 'Coworking', lat: -8.8175, lng: 15.2221, price: 4000 },
  { id: 10, name: 'Coworking', lat: -8.8075, lng: 14.5121, price: 3500 },
  { id: 11, name: 'Coworking', lat: -8.856451667908553, lng: 13.235571007277676, price: 4500 },
  { id: 12, name: 'Escritório', lat: -8.8125, lng: 14.2221, price: 5000 },
  { id: 13, name: 'Escritório', lat: -8.922271276766985, lng: 13.172727052367193, price: 6000 },
  { id: 14, name: 'Escritório', lat: -8.921944027566918, lng: 14.18336924903646, price: 3000 },
  { id: 15, name: 'Escritório', lat: -8.8175, lng: 13.2221, price: 2500 },
  // Add more hotels as needed
];

function Mapa() {
  const [userLocation, setUserLocation] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script', googleMapsApiKey: "AIzaSyA8gEDLkGgSkgPFsUqMl_BSrHbM2QxHh4E", // Replace with your actual API key
  });

  const [map, setMap] = useState(null);

  useEffect(() => {
    // Code to get user's geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error('Error getting user location:', error);
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser');
    }
  }, []);

  const onLoad = React.useCallback(function callback(map) {
    setMap(map);
  }, []);

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

  function handleReservation(selectedHotel) {
    // Add logic to handle the reservation, such as displaying a booking form, managing availability, and confirming the reservation.
    // This can involve integrating a reservation management system or a third-party booking service.
    // Example: Display a booking form for the selected hotel
    console.log(`Initiate reservation for ${selectedHotel.name}`);
    // Additional logic for managing the reservation
  }

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle} center={userLocation || { lat: 0, lng: 0 }}
      zoom={userLocation ? 7 : 2} onLoad={onLoad} onUnmount={onUnmount}
    >
      {hotels.map((hotel) => (
        <>
          <InfoWindow key={hotel.id} position={{ lat: hotel.lat, lng: hotel.lng }} onCloseClick={() => { setSelectedHotel(null); }}>
            
            <div onClick={() => { setSelectedHotel(hotel); }} style={{ color: 'green' }} >
              <h5>{`${hotel.price} Kz`}</h5>
            </div>
          </InfoWindow>
        </>
      ))}

      {selectedHotel && (
        <InfoWindow onCloseClick={() => { setSelectedHotel(null); }} position={{ lat: selectedHotel.lat, lng: selectedHotel.lng }} >
          <div>
            <h2>{selectedHotel.name}</h2>
            <p>{`${selectedHotel.price} Kz`}</p>
            <button onClick={() => handleReservation(selectedHotel)}>Reservar Agora</button>
            {/* Additional booking features can be added here */}
          </div>
        </InfoWindow>
      )}

    </GoogleMap>

  ) : (
    <p>Loading...</p>
  );
}


function Localizacao() {
  return (
    <>
      <Mapa />
      {/* Your additional components or content for booking management */}
    </>
  );
}

export default Localizacao;


/*
import React, { useEffect, useState } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';

const containerStyle = {
  width: '100vw',
  height: '100vh',
};

const hotels = [
    { id: 1, name: 'Hotel A', lat: -8.8275, lng: 13.2431, price: 5000 },
    { id: 2, name: 'Hotel B', lat: -8.8375, lng: 13.2331, price: 7000 },
    { id: 3, name: 'Hotel C', lat: -8.8175, lng: 13.2231, price: 8000 },
    { id: 4, name: 'Hotel D', lat: -8.808594884855273, lng: 13.342309268571828, price: 6000 },
    { id: 5, name: 'Hotel E', lat: -8.8225, lng: 13.2321, price: 5500 },
    { id: 6, name: 'Hotel F', lat: -8.817631531518073, lng: 13.291896776770663, price: 6500 },
    { id: 7, name: 'Hotel G', lat: -8.8025, lng: 13.2121, price: 7500 },
    { id: 8, name: 'Hotel H', lat: -8.8275, lng: 13.2421, price: 4500 },
    { id: 9, name: 'Hotel I', lat: -8.8175, lng: 13.2221, price: 4000 },
    { id: 10, name: 'Hotel J', lat: -8.8075, lng: 13.2121, price: 3500 },
    { id: 11, name: 'Hotel K', lat: -8.856451667908553, lng: 13.235571007277676, price: 4500 },
    { id: 12, name: 'Hotel L', lat: -8.8125, lng: 13.2221, price: 5000 },
    { id: 13, name: 'Hotel M', lat: -8.922271276766985, lng: 13.172727052367193, price: 6000 },
    { id: 14, name: 'Hotel N', lat: -8.921944027566918, lng: 13.18336924903646, price: 3000 },
    { id: 15, name: 'Hotel O', lat: -8.8175, lng: 13.2221, price: 2500 },
   
    // Add more hotels as needed
   ];

function Mapa() {
  const [userLocation, setUserLocation] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: "AIzaSyA8gEDLkGgSkgPFsUqMl_BSrHbM2QxHh4E", // Replace with your actual API key
  });

  const [map, setMap] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error('Error getting user location:', error);
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
    }
  }, []);

  const onLoad = React.useCallback(function callback(map) {
    setMap(map);
  }, []);

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={userLocation || { lat: 0, lng: 0 }} // Default to center of the world if user location is not available
      zoom={userLocation ? 7 : 2} // Zoom level, adjust as needed
      onLoad={onLoad}
      onUnmount={onUnmount}
    >
      {hotels.map((hotel) => (
        <>
          <InfoWindow
            key={hotel.id}
            position={{ lat: hotel.lat, lng: hotel.lng }}
            onCloseClick={() => {
              setSelectedHotel(null);
            }}
        
          >
            <div 
              onClick={() => {
                setSelectedHotel(hotel);
              }}
              style={{ color: 'green' }}
            >
              <h5>{`${hotel.price} Kz`}</h5>
            </div>
          </InfoWindow>
        </> 
      ))}

      {selectedHotel && (
        <InfoWindow
          onCloseClick={() => {
            setSelectedHotel(null);
          }}
          position={{ lat: selectedHotel.lat, lng: selectedHotel.lng }}
        >
          <div>
            <h2>{selectedHotel.name}</h2>
            <p>{`Price: $${selectedHotel.price}`}</p>
            {/* Add more details as needed *//*}
</div>
</InfoWindow>
)}

 

</GoogleMap>
) : (
<></>
);
}


function Localizacao() {
 
return (
<>
<div></div>
</>
);
}

export default Mapa;*/
