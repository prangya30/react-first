import { useState, useEffect } from "react";
const useRestaurantMenu = (resId) => {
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
    return resInfo;
};

export default useRestaurantMenu;