const ItemList = ({ items = [] }) => {
  const handleAddItem = (info) => {
    console.log("Added to cart:", info);
  };

  return (
    <div className="divide-y divide-gray-200 mt-3">
      {items.map((item) => {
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
  );
};

export default ItemList;
