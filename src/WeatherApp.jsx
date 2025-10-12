// here we created a main component (parent Component) which will render the search box and info box components

import {useState} from "react";
import SearchBox from "./SearchBox.jsx";
import InfoBox from "./InfoBox.jsx";

export default function WeatherApp() {

    const [weatherInfo, setWeatherinfo] = useState({
        city: "Delhi",
        feelsLike: 29.22,
        humidity: 26,
        temp: 30.8,
        tempMax: 30.8,
        tempMin: 30.8,
        weatherType: "Clear",
    });

    let updateInfo = (newInfo) =>{
        setWeatherinfo(newInfo); // updating the weatherInfo state with the newInfo object received from the SearchBox component
    }

    return (
        <div style={{textAlign: "center"}}>
            <h2>Weather App by Yashodhan</h2>
            <SearchBox updateInfo={updateInfo}/> {/* passing the updateInfo function as a prop to the SearchBox component to update the weatherInfo state */}`
    
            <InfoBox info={weatherInfo}/> {/* passing the weatherInfo state as a prop to the InfoBox component to show on weather app */}
        </div>
    )
}