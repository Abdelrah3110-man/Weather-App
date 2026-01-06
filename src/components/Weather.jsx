import React, { useEffect, useRef, useState } from "react";
import { SearchIcon } from "lucide-react";
import Clear_icon from "../assets/clear.png";
import Humidity_icon from "../assets/humidity.png";

import Cloud_icon from "../assets/cloud.png";
import Snow_icon from "../assets/snow.png";
import Rain_icon from "../assets/rain.png";
import drizzle_icon from "../assets/drizzle.png";
import Wind_icon from "../assets/wind.png";
import axios from "axios";

const Weather = () => {
  const inputRef = useRef();

  const [weatherData, setWeatherData] = useState(false);
  const allIcons = {
    "01d": Clear_icon,
    "01n": Clear_icon,
    "02d": Cloud_icon,
    "02n": Cloud_icon,
    "03d": Cloud_icon,
    "03n": Cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": Rain_icon,
    "09n": Rain_icon,
    "10d": Rain_icon,
    "10n": Rain_icon,
    "13d": Snow_icon,
    "13n": Snow_icon,
  };
  const [info, setInfo] = useState(false);
  const fetchCityInfo = async (city) => {
    try {
      const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${city}`;
      const respond = await axios.get(wikiUrl);
      // console.log(respond.data.extract);
      setInfo(respond.data.extract);
    } catch (error) {
      console.log(error);
    }
  };
  const search = async (city) => {
    try {
      const Api = import.meta.env.VITE_APP_ID;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${Api}`;
      const res = await axios.get(url);
      const data = res.data;
      // console.log(data);
      const icon = allIcons[data.weather[0].icon] || Clear_icon;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    search("suez");
    fetchCityInfo("suez");
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen p-8 lg:p-2">
      <div className="w-full max-w-5xl p-8  bg-linear-to-r from-[#2f4680] to-[#500ae4] rounded-3xl shadow-2xl">
        <div className=" flex justify-between gap-4">
          <input
            ref={inputRef}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const cityName = inputRef.current.value.trim();
                if (cityName) {
                  search(cityName);
                  fetchCityInfo(cityName);
                }
              }
            }}
            className=" bg-white/95 w-full  p-4 rounded-4xl text-[#500ea4]  placeholder-black/40 focus:outline-none focus:text-[#500ea4] "
            type="text"
            placeholder="Search"
          />
          <SearchIcon
            className="w-14 h-14 text-violet-400  bg-white/95 my-auto p-4 rounded-full  cursor-pointer "
            onClick={() => (
              search(inputRef.current.value),
              fetchCityInfo(inputRef.current.value)
            )}
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 my-1 gap-0 py-10">
          <p className="text-white/80 text-sm lg:text-lg my-auto md:text-xl p-4 pr-4  text-start leading-relaxed  bg-white/10 rounded-3xl  order-2 lg:order-1">
            {info && info.length > 20 ? info : " "}
          </p>
          <div className="  flex items-center justify-center flex-wrap flex-col order-1 lg:order-2">
            <div className=" flex items-center justify-center flex-wrap flex-col ">
              <img src={weatherData.icon} className=" w-40 h-40 "></img>
              <p className=" text-white/80 text-3xl lg:text-5xl md:text-4xl font-extra tracking-tighter  ">
                {weatherData.temperature}°
                <span className="text-white/80 text-3xl">c</span>
              </p>
              <p className="text-white/80 text-2xl lg:text-4xl md:text-3xl p-1 my-1">
                {weatherData.location}
              </p>
            </div>
            <div className="grid grid-cols-2 my-10 gap-1">
              <div className="flex gap-2">
                <img src={Humidity_icon} className=" w-10 h-10" />
                <div className="flex flex-col flex-wrap items-start">
                  <p className=" text-white/80 text-sm lg:text-xl md:text-lg">
                    {weatherData.humidity} %
                  </p>
                  <p className=" text-white/80 text-xs lg:text-xl md:text-xl">
                    Humidity
                  </p>
                </div>
              </div>
              <div className="flex gap-2  ">
                <img src={Wind_icon} className=" w-11 h-11" />
                <div className="flex flex-col flex-wrap items-start ">
                  <p className=" text-white/80 text-xs lg:text-xl md:text-lg ">
                    {weatherData.windSpeed} Km/h
                  </p>
                  <p className=" text-white/80 text-xs lg:text-xl md:text-xl">
                    Wind Speed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <footer className="mt-1 text-white/40 text-xs md:text-md font-light tracking-widest uppercase">
          Developed with ❤️ by Abdelrahman
        </footer>
      </div>
    </div>
  );
};

export default Weather;
