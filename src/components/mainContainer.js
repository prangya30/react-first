import Shimmer from "./Shimmer";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, withPromotedLabel } from "./Cards";
import useRestaurantList from "../utils/useRestaurantList";
const MainContainer = () => {
   const [searchTerm, setSearchTerm] = useState("");
   const CardPromoted = withPromotedLabel(Card);
    const { listOfRestaurant, filteredRestaurant, handleSearch } = useRestaurantList();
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
                <Link key={restaurant.info.id}  to={ "/restaurants/" + restaurant.info.id }>
                  { restaurant.info.promoted ? (
                    <CardPromoted  resData={restaurant.info} />
                    ) : 
                    <Card resData={restaurant.info} />
                  }
                </Link>
            ))}
        </div>
      </div>
    );
};

export default MainContainer;