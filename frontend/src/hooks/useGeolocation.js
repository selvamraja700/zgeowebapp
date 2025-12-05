import { useEffect, useState } from 'react';

export function useGeolocation() {
  const [coords, setCoords] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | allowed | denied | error

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setStatus('error');
      return;
    }

    const success = (pos) => {
      setCoords({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      });
      setStatus('allowed');
    };

    const error = (err) => {
      console.error('Geolocation error', err);
      if (err.code === err.PERMISSION_DENIED) setStatus('denied');
      else setStatus('error');
    };

    navigator.geolocation.getCurrentPosition(success, error);
  }, []);

  return { coords, status };
}
