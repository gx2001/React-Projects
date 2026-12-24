import { useRef, useState ,useEffect ,useCallback } from 'react';

import Places from './components/Places.jsx';
import { AVAILABLE_PLACES } from './data.js';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import logoImg from './assets/logo.png';
import { sortPlacesByDistance } from './loc.js';



const storedPlaces = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
const actualStoredPlaces = storedPlaces.map((id) => 
  AVAILABLE_PLACES.find((place) => place.id ===id)
);

function App() {


  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position)=>{
      const sortedPlaces = 
      sortPlacesByDistance(AVAILABLE_PLACES,position.coords.latitude,position.coords.longitude);
      setAvailablePlaces(sortedPlaces);
    });


  },[])
  // Using Empty array as dependency to run only once on mount

  const [modalIsOpen,setModalIsOpen] = useState(false);


  const selectedPlace = useRef();
  const [pickedPlaces, setPickedPlaces] = useState([]);

  const [availablePlaces , setAvailablePlaces] = useState([]); // Changged to use state for available places

  function handleStartRemovePlace(id) {
    setModalIsOpen(true);
    selectedPlace.current = id;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  function handleSelectPlace(id) {
    setPickedPlaces((prevPickedPlaces) => {
      if (prevPickedPlaces.some((place) => place.id === id)) {
        return prevPickedPlaces;
      }
      const place = AVAILABLE_PLACES.find((place) => place.id === id);
      return [place, ...prevPickedPlaces];
    });

    const storedPlaces = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
    if (storedPlaces.indexOf(id) === -1) {
      localStorage.setItem(
        'selectedPlaces',
        JSON.stringify([...storedPlaces, id])
      );  
    }
  }

  const handleRemovePlace = useCallback(function handleRemovePlace() {
    setPickedPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current)
    );
    setModalIsOpen(false);

    const storedPlaces = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
    localStorage.setItem('selectedPlaces',JSON.stringify(storedPlaces.filter((id) => id !== selectedPlace.current)));

  },[]);

  return (
    <>
      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        {modalIsOpen && <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />}
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        <Places
          title="I'd like to visit ..."
          fallbackText={'Select the places you would like to visit below.'}
          places={pickedPlaces}
          onSelectPlace={handleStartRemovePlace}
        />
        <Places
          title="Available Places"
          places={availablePlaces}
          fallbackText='Sorting Places by Distance !'
          onSelectPlace={handleSelectPlace}
        />
      </main>
    </>
  );
}

export default App;
