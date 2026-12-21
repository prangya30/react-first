import { useState } from "react";

const RestaurantCategory = ({ data }) => {
  const [showItems, setShowItems] = useState(true);
  const itemCards = data?.itemCards || [];

  const handleAddItem = (info) => {
    console.log("Added to cart:", info);
  };

  return (
    <div className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-4 rounded-xl">
      {/* Category Header */}
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setShowItems((prev) => !prev)}
      >
        <span className="font-bold text-lg text-gray-900">
          {data?.title} ({itemCards.length})
        </span>
        <span>{showItems ? "⬆️" : "⬇️"}</span>
      </div>

      {/* Item Cards List */}
      {showItems && (
        <div className="divide-y divide-gray-200 mt-3">
          {itemCards.map((item) => {
            const info = item?.card?.info;
            if (!info) return null;

            const price = (info.price ?? info.defaultPrice ?? 0) / 100;

            return (
              <div
                key={info.id}
                className="py-4 flex justify-between items-start gap-6 text-left"
              >
                {/* Left: Name & Category header, Price, Description */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-base text-gray-900">
                      {info.name}
                    </h3>
                    {info.category && (
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-orange-100 text-orange-700">
                        {info.category}
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-gray-800 mt-1">
                    ₹{price}
                  </p>

                  {info.description && (
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                      {info.description}
                    </p>
                  )}
                </div>

                {/* Right: Image + Add button underneath */}
                <div className="flex flex-col items-center shrink-0 w-32">
                  {info.imageId && (
                    <img
                      src={
                        "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300/" +
                        info.imageId
                      }
                      alt={info.name}
                      className="w-32 h-24 object-cover rounded-xl shadow-sm"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => handleAddItem(info)}
                    className="mt-2 w-24 py-1.5 bg-white border border-gray-300 text-green-600 font-bold text-sm rounded-lg shadow-sm hover:bg-green-50 active:scale-95 transition-all cursor-pointer"
                  >
                    ADD +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RestaurantCategory;
