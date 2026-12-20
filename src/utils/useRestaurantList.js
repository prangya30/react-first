import { useEffect, useState } from "react";

/**
 * Custom hook to fetch the restaurant list and handle search filtering.
 * @returns {{
 *   listOfRestaurant: Array,
 *   filteredRestaurant: Array,
 *   handleSearch: (searchTerm: string) => void
 * }}
 */
const useRestaurantList = () => {
  const [listOfRestaurant, setListOfRestaurant] = useState([]);
  const [filteredRestaurant, setFilteredRestaurant] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const apiUrl = "https://namastedev.com/api/v1/listRestaurants";
    const response = await fetch(
      "https://corsproxy.io/?key=YOUR_API_KEY&url=" + encodeURIComponent(apiUrl)
    );
    const json = await response.json();
    const restaurants =
      json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants || [];
    setListOfRestaurant(restaurants);
    setFilteredRestaurant(restaurants);
  };

  const handleSearch = (searchTerm) => {
    const filtered = listOfRestaurant.filter((restaurant) =>
      restaurant.info.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredRestaurant(filtered);
  };

  return { listOfRestaurant, filteredRestaurant, handleSearch };
};

export default useRestaurantList;
