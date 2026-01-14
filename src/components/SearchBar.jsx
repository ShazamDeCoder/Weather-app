import { useState } from "react";
import { FiSearch } from "react-icons/fi";

const SearchBar = ({ onSearch }) => {
    const [city, setCity] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!city.trim()) return;
        onSearch(city);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex items-center bg-white shadow-lg rounded-full w-full max-w-md px-4 py-2 mb-6"
        >
            <FiSearch className="text-gray-500 text-xl" />
            <input
                type="text"
                placeholder="Enter city name..."
                className="flex-1 ml-2 outline-none text-gray-700"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
        </form>
    );
};

export default SearchBar;
