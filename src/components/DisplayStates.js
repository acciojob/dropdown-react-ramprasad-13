import React, { useState } from "react";

function DisplayStates({ states }) {
  // 1. Initialize State for indices. Default to 0 (first item).
  const [selectedStateIndex, setSelectedStateIndex] = useState(0);
  const [selectedCityIndex, setSelectedCityIndex] = useState(0);
  const [selectedLandmarkIndex, setSelectedLandmarkIndex] = useState(0);

  // 2. derived data: Get the actual objects based on current indices
  const currentState = states[selectedStateIndex];
  const currentCity = currentState.city[selectedCityIndex];
  const currentLandmark = currentCity.landmarks[selectedLandmarkIndex];

  // 3. Handlers
  const handleStateChange = (e) => {
    const newIndex = parseInt(e.target.value);
    setSelectedStateIndex(newIndex);
    // Reset child dropdowns to first option when parent changes
    setSelectedCityIndex(0);
    setSelectedLandmarkIndex(0);
  };

  const handleCityChange = (e) => {
    const newIndex = parseInt(e.target.value);
    setSelectedCityIndex(newIndex);
    // Reset child dropdown when parent changes
    setSelectedLandmarkIndex(0);
  };

  const handleLandmarkChange = (e) => {
    const newIndex = parseInt(e.target.value);
    setSelectedLandmarkIndex(newIndex);
  };

  return (
    <div className="container">
      {/* --- STATE SECTION --- */}
      <div className="section">
        <h3>Select State</h3>
        <select id="state" value={selectedStateIndex} onChange={handleStateChange}>
          {states.map((state, index) => (
            <option key={index} value={index}>
              {state.name}
            </option>
          ))}
        </select>
        
        <div id="state-title">
            <strong>Selected State:</strong> {currentState.name}
        </div>
        <div id="state-description">
            {currentState.description}
        </div>
      </div>

      {/* --- CITY SECTION --- */}
      <div className="section">
        <h3>Select City</h3>
        {/* We map over the cities of the CURRENTLY selected state */}
        <select id="city" value={selectedCityIndex} onChange={handleCityChange}>
          {currentState.city.map((city, index) => (
            <option key={index} value={index}>
              {city.name}
            </option>
          ))}
        </select>

        <div id="city-name">
            <strong>Selected City:</strong> {currentCity.name}
        </div>
        <div id="city-description">
            {currentCity.description}
        </div>
      </div>

      {/* --- LANDMARK SECTION --- */}
      <div className="section">
        <h3>Select Landmark</h3>
        {/* We map over the landmarks of the CURRENTLY selected city */}
        <select id="landmark" value={selectedLandmarkIndex} onChange={handleLandmarkChange}>
          {currentCity.landmarks.map((landmark, index) => (
            <option key={index} value={index}>
              {landmark.name}
            </option>
          ))}
        </select>

        <div id="landmark-name">
            <strong>Selected Landmark:</strong> {currentLandmark.name}
        </div>
        <div id="landmark-description">
            {currentLandmark.description}
        </div>
      </div>
    </div>
  );
}

export default DisplayStates;