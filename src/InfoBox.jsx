// here we first create a model of the data we want to show using material ui card component
// first we created a model of the data we want to show using material ui card component and then after we take the data from the parent component using props and show it on the card component

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WbSunnyIcon from '@mui/icons-material/WbSunny';

export default function InfoBox({ info }) { // getting the info prop from the parent component WeatherApp

  let INIT_URL = "https://plus.unsplash.com/premium_photo-1733317236155-b0e1a2930f37?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170";

  const HOT_URL = "https://images.unsplash.com/photo-1658750691955-7ba9fbb96a17?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170";
  const COLD_URL = "https://images.unsplash.com/photo-1612119276551-be9efb8ea36a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1169";
  const RAINY_URL = "https://images.unsplash.com/photo-1599806112354-67f8b5425a06?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=685";


  return (
    <div className="InfoBox">

      <Card sx={{ maxWidth: 345 }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="140"
            image={info.humidity > 80 ? RAINY_URL : info.temp > 15 ? HOT_URL : COLD_URL}
            alt="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city} {
                info.humidity > 80 ? <ThunderstormIcon/> : info.temp > 15 ? <WbSunnyIcon/> : <AcUnitIcon/>
              }
            </Typography>
            <Typography variant="body2" color="text.secondary" component={"span"}>
              <div>
                <p>Temperature: {info.temp} &deg;C</p>
                <p>Humidity: {info.humidity} </p>
                <p>Min Temp: {info.tempMin} &deg;C</p>
                <p>Max Temp: {info.tempMin} &deg;C</p>
                <p>The Weather can be describes as <b>{info.weatherType}</b> Feels like : {info.feelsLike}</p>
              </div>
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </div>
  )
}