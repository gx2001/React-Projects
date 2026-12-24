import {useState,useEffect} from 'react';
import Places from './Places.jsx';
import Error from './Error.jsx';
import {sortPlacesByDistance} from '../loc.js'
import { fetchAvailablePlaces } from '../http.js';


export default function AvailablePlaces({ onSelectPlace }) {
  const [availablePlaces ,setAvailablePlaces ] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error,setError] = useState();

  useEffect(() => {
    setIsLoading(true);
    async function fetchPlaces() {
      try{


        const places = await fetchAvailablePlaces();
                
        // Set places without location sorting first
        setAvailablePlaces(places);
        setIsLoading(false);
        
        // Then try to get location and sort
        navigator.geolocation.getCurrentPosition((position) => {
          const sortedPlaces = sortPlacesByDistance(
            places,
            position.coords.latitude,
            position.coords.longitude
          );
          setAvailablePlaces(sortedPlaces);
        });
      }
      catch(error){
        setError({
          message: error.message || 'Could not fetch places.'
        });
        setIsLoading(false);
      }
    }
    
    fetchPlaces();
  }, []);

  if (error){
    return <Error title = 'An Error Occured!' message = {error.message}/>
  }

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
      isLoading={isLoading}
    />
  );
}