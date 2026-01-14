import { WiHumidity, WiStrongWind } from "react-icons/wi";

const WeatherCard = ({ weather }) => {
    return (
        <div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl p-6 w-full max-w-md text-center">
            <h2 className="text-2xl font-bold text-gray-700">
                {weather.name}, {weather.sys.country}
            </h2>

            <p className="text-6xl font-bold text-blue-600 my-4">
                {Math.round(weather.main.temp)}°C
            </p>

            <p className="capitalize text-gray-500 text-lg">
                {weather.weather[0].description}
            </p>

            <div className="flex justify-around mt-6">
                <div className="flex flex-col items-center">
                    <WiHumidity className="text-4xl text-blue-500" />
                    <p className="text-gray-600">{weather.main.humidity}%</p>
                    <span className="text-sm text-gray-400">Humidity</span>
                </div>

                <div className="flex flex-col items-center">
                    <WiStrongWind className="text-4xl text-blue-500" />
                    <p className="text-gray-600">{weather.wind.speed} m/s</p>
                    <span className="text-sm text-gray-400">Wind</span>
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;
