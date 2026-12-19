import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () => {
     const { resId } = useParams();
    const [resInfo, setRestInfo] = useState(null);
    useEffect(() => {
        fetchMenu();
        console.log("Fetching restaurant menu...");
    }, []);

    const fetchMenu = async () => {
        const apiUrl = "https://namastedev.com/api/v1/listRestaurantMenu/";
        const data = await fetch("https://corsproxy.io/?key=YOUR_API_KEY&url=" + encodeURIComponent(apiUrl) + resId);
        const jsonRes = await data.json();
        setRestInfo(jsonRes.data);
    };
    if( resInfo === null) return <Shimmer/>;
    const { name, cuisines, costForTwoMessage } =
        resInfo?.cards[2]?.card?.card?.info;

    const categories =
        resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
        (c) =>
            c.card?.["card"]?.["@type"] ===
            "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
        );
    return (
    <div className="menu">
        <h1>{name}</h1>
         <p className="font-bold text-lg">
            {cuisines.join(", ")} - {costForTwoMessage}
        </p>
        { categories.map(  (category) => (
            <RestaurantCategory key={category?.card?.card.title} data={category?.card?.card} />
        ))}
    </div>
    )
};
export default RestaurantMenu;