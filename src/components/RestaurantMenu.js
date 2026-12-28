import { useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import RestaurantCategory from "./RestaurantCategory";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);
  const [showIndex, setShowIndex] = useState(0);

  if (!resInfo) return <Shimmer />;

  const {
    name,
    cloudinaryImageId,
    locality,
    areaName,
    cuisines = [],
    costForTwo,
    costForTwoMessage,
    avgRating,
    avgRatingString,
    totalRatingsString,
    sla,
  } = resInfo?.cards?.[2]?.card?.card?.info || {};

  const categories =
    resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
      (c) =>
        c.card?.["card"]?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    ) || [];

  const locationText = [locality, areaName].filter(Boolean).join(", ");
  const ratingText = avgRatingString || avgRating;
  const costText = costForTwoMessage || costForTwo;

  return (
    <div className="my-6 text-center">
      <h1 className="text-2xl font-extrabold text-gray-900">{name}</h1>

      {cuisines.length > 0 && (
        <p className="text-sm font-medium text-orange-600 mt-1">
          {cuisines.join(", ")}
        </p>
      )}

      {locationText && (
        <p className="text-sm text-gray-500 mt-0.5">{locationText}</p>
      )}

      {cloudinaryImageId && (
        <div className="mt-4 flex justify-center">
          <img
            className="w-full max-w-md h-56 object-cover rounded-2xl shadow-sm"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
              cloudinaryImageId
            }
            alt={name}
          />
        </div>
      )}

      {/* Rating (with total ratings in brackets) & Cost for two */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold text-gray-800">
        {ratingText && (
          <span className="flex items-center gap-1">
            <span className="text-green-600">⭐</span>
            <span>{ratingText}</span>
            {totalRatingsString && (
              <span className="text-gray-500 font-normal">
                ({totalRatingsString})
              </span>
            )}
          </span>
        )}

        {ratingText && costText && <span className="text-gray-400">•</span>}

        {costText && <span>{costText}</span>}

        {(sla?.slaString || sla?.lastMileTravelString) && (
          <>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600 font-medium">
              {[sla?.slaString, sla?.lastMileTravelString]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </>
        )}
      </div>

      {/* Menu Categories */}
      <div className="mt-6">
        {categories.map((category, index) => (
          <RestaurantCategory
            key={category?.card?.card?.title}
            data={category?.card?.card}
            showItems={index === showIndex}
            setShowIndex={() =>
              setShowIndex((prevIndex) => (prevIndex === index ? null : index))
            }
          />
        ))}
      </div>
    </div>
  );
};

export default RestaurantMenu;
