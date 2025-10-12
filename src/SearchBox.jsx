// here we will create a search box to search for the weather of a city, here we wrote the code to fetch the data from the api and log it to the console

import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import {useState} from "react";

export default function SearchBox({updateInfo}){ // receiving the updateInfo function as a prop from the WeatherApp component to update the weatherInfo state(and it should be in the main component only)
    let[city, setCity] = useState("");
    let[error, setError] = useState(false);

    const API_URL = "http://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "2f72692d2b63924f9b8c07ec5e0d6bbf";

    let getWeatherInfo = async()=>{
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json(); // converting the response to json format
    
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weatherType: jsonResponse.weather[0].main,
            };
            console.log(result);
            return result;
        }catch(error){
            throw error;
        }
       
    };

    let handleChange = (event) => {
        setCity(event.target.value);
    };

    let handleSubmit = async (event) =>{
        try{
            event.preventDefault();
            console.log(city);
            setCity("");
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo); // calling the updateInfo function passed as a prop from the WeatherApp component to update the weatherInfo state
        }catch(error){
            setError(true);
        }
        
    }
    return (
        <div className="searchBox">
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange}/>
                <br></br> <br></br>
                <Button variant="contained" type="submit" >Search</Button>
                {error && <p style={{color:"red"}}> No such place exist!</p>}
            </form>
            
        </div>
    )
}