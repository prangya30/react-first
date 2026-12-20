import { Card } from "./Cards";
import { SearchBar } from "./SearchBar";
import {resList} from "../utils/mockData";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
const MainContainer = () => {
    const [listOfRestaurant, setListOfRestaurant] = useState([]);
    const [filteredRestaurant, setFilteredRestaurant] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {

        const apiUrl = "https://namastedev.com/api/v1/listRestaurants";
        const response = await fetch(
            "https://corsproxy.io/?key=YOUR_API_KEY&url=" + encodeURIComponent(apiUrl)
        );
        const json = await response.json();   
        console.log(json?.data?.data?.cards[1]);
        setListOfRestaurant(
        json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
        );
        setFilteredRestaurant(
        json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
        );
    }

    const handleSearch = (searchTerm) => {
        const filtered = listOfRestaurant.filter((restaurant) =>
            restaurant.info.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredRestaurant(filtered);
    };
    return listOfRestaurant.length === 0? ( <Shimmer/> ) : (
      <div>
        {/* Search Bar */}
        <div className="flex items-center gap-2 mx-4 mt-6 mb-2">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for restaurants..."
            className="w-72 px-4 py-2 border border-gray-300 rounded-full text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200 transition-all duration-200"
          />
          <button
            onClick={() => handleSearch(searchTerm)}
            className="px-5 py-2 bg-orange-500 text-white text-sm font-semibold rounded-full hover:bg-orange-600 transition-all duration-200"
          >
            🔍 Search
          </button>
        </div>
        <div className="flex flex-wrap gap-4 ml-2 mt-4">
            { filteredRestaurant.map(restaurant => (
                <Link key={restaurant.info.id}  to={ "/restaurants/" + restaurant.info.id }></Link>
            ))}
        </div>
      </div>
    );
};

export default MainContainer;