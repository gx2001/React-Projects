import { useRef, useState, useCallback , useEffect } from 'react';

import Places from './components/Places.jsx';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import logoImg from './assets/logo.png';
import AvailablePlaces from './components/AvailablePlaces.jsx';
import { fetchUserPlaces, updateUserPlaces } from './http.js';
import Error from './components/Error.jsx';

function App() {
  const selectedPlace = useRef();

  const [userPlaces, setUserPlaces] = useState([]);

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [errorUpdatingPlaces, setErrorUpdatingPlaces] = useState();

  const [availablePlaces ,setAvailablePlaces ] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error,setError] = useState();

  useEffect(()=>{
    async function fetchPlaces() {
      setIsLoading(true);
      try {
        const places = await fetchUserPlaces();
        setAvailablePlaces(places);
      }
      catch(error){
        setError({message: error.message || 'Could not fetch places.'});
      }
      setIsLoading(false);
    }
    fetchPlaces();
  },[])


  function handleStartRemovePlace(place) {
    setModalIsOpen(true);
    selectedPlace.current = place;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  async function handleSelectPlace(selectedPlace) {
    setUserPlaces((prevPickedPlaces) => {
      if (!prevPickedPlaces) {
        prevPickedPlaces = [];
      }
      if (prevPickedPlaces.some((place) => place.id === selectedPlace.id)) {
        return prevPickedPlaces;
      }
      return [selectedPlace, ...prevPickedPlaces];
    });

    try {
    await updateUserPlaces([selectedPlace , ...userPlaces ]);
    }
    catch (error) {
      setUserPlaces(userPlaces);
      setErrorUpdatingPlaces({message : error.message || 'Failed to update places.'});
    }
  }

  const handleRemovePlace = useCallback(async function handleRemovePlace() {
    setUserPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current.id)
    );


    try{
      updateUserPlaces(userPlaces.filter((place) => place.id !== selectedPlace.current.id))
    }
    catch(error){
      setUserPlaces(userPlaces);
      setErrorUpdatingPlaces({
        message: error.message || 'Failed to update places.',
      });
    }
    setModalIsOpen(false);
  }, []);

  function handleError(){
    setErrorUpdatingPlaces(null);
  }

  return (
    <>
      <Modal open={modalIsOpen || !!errorUpdatingPlaces} onClose={modalIsOpen ? handleStopRemovePlace : handleError}>
        {errorUpdatingPlaces && (
          <Error 
            title="An Error Occured in Update !"
            message={errorUpdatingPlaces.message}
            onConfirm={handleError}
          />
        )}
        {modalIsOpen && (
          <DeleteConfirmation
            onCancel={handleStopRemovePlace}
            onConfirm={handleRemovePlace}
          />
        )}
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
        {error && <Error title = "An error occured!" message = {error.message}/>}
        { ! error && (<Places
          title="I'd like to visit ..."
          fallbackText="Select the places you would like to visit below."
          places={userPlaces}
          onSelectPlace={handleStartRemovePlace}
          loadingText='Fetching your Places...'
          isLoading = {isLoading}
        />
    )}

        <AvailablePlaces onSelectPlace={handleSelectPlace} />
      </main>
    </>
  );
}

export default App;
