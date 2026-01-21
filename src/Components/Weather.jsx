import { useState } from "react"
import axios from "axios"


function Weather() {


    const [city, setcity] = useState("")
    const [weather, setweather] = useState("")
    const [temp, settemp] = useState("")
    const [desc, setdesc] = useState("")
    


    function City(event) {

        setcity(event.target.value)

    }

    function handleweather() {

        const weather = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=3e1cebf7fe48ccec8d60e60a5b43dd41`)

        weather.then(function(success){

            console.log(success.data)
            setweather(success.data.weather[0].main)
            settemp(success.data.main.temp)
            setdesc(success.data.weather[0].description)
        })
    }

    return(
        <div className="bg-black p-20">
            <div className="bg-white p-10 rounded-md flex flex-col justify-center items-center gap-5">
                <h1 className="text-2xl text-violet-500">Weather Report</h1>
                <p>I can give you a weather report about your city : )</p>
                <input type="text" className="mt-2 border border-black rounded-md outline-none focus:border-violet-500" onChange={City}></input>
                <button className="bg-violet-500 text-white p-2 border rounded-md hover:shadow-xl/20" onClick={handleweather}>Submit</button>
                <div className="flex flex-col gap-5">
                    <h1 className="bg-amber-300 p-2 rounded-2xl text-pink-400">Weather: {weather}</h1>
                    <h1 className="bg-amber-300 p-2 rounded-2xl text-pink-400">Temperature: {temp} F</h1>
                    <h1 className="bg-amber-300 p-2 rounded-2xl text-pink-400">Description: {desc}</h1>
                </div>

            </div>
        </div>
    )
}

export default Weather