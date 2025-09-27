import styles from './Home.module.css';
import cloud from './../assets/cloud.png';
import clear from './../assets/clear.png'
import rain from './../assets/rain.png'
import snow from './../assets/snow.png'
import drizzle from './../assets/drizzle.png'
import { useEffect, useState } from 'react';

export default function Home() {

    // API https://openweathermap.org/current#name
    async function Search(name) {
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${name}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

            const response = await fetch(url);
            const data = await response.json();
            console.log(data);
            const icon = ALLIcons[data.weather[0].icon] || clear;
            setWeatherData({
                humidity: data.main.humidity,
                speed: data.wind.speed,
                temp: Math.floor(data.main.temp),
                location: data.name,
                icon: icon
            })
        } catch (error) {
            
        }
    }

    useEffect(() => {
        Search("New York");
    }, []);

    const ALLIcons = {
        "01d": clear,
        "01n": clear,
        "02d": cloud,
        "02n": cloud,
        "03d": cloud,
        "03n": cloud,
    }

    const [watherData, setWeatherData] = useState(false);

    const [search, setSearch] = useState('');

    async function handleForm(e) {
        e.preventDefault();
        await Search(search);
    }

    return (
        <>
        <main className={styles['main']}>
            <div className={styles['card']}>
                <div className={styles['form']}>
                    <input type="text" className={styles['search']} placeholder='Search for a city' onChange={(e) => setSearch(e.target.value)}/>
                    <button type='submit' name='submit' className={styles['submit']} onClick={() => Search(search)}>
                        <i className={`${styles['search-icon']} bi bi-search`}></i>
                    </button>
                </div>
                <div className={styles['weather']}>
                    <img src={watherData.icon} alt="img" className={styles['img']}/>
                </div>
                <div className={styles['degree']}>
                    {watherData.temp + '°C'}
                </div>
                <div className={styles['city']}>
                    {watherData.location}
                </div>
                <div className={styles['details']}>
                    <div className={styles['humidity']}>
                        <p>Humidity</p>
                        <p>{watherData.humidity+ ' %'}</p>
                    </div>
                    <div className={styles['wind']}>
                        <p>Wind Speed</p>
                        <p>{watherData.speed + ' Km/h'}</p>
                    </div>
                </div>
            </div>
        </main>
        </>
    );
}







