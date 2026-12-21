

export const Card = ({ resData }) => {
    return (
        <div className="w-50 rounded-2xl overflow-hidden shadow-md bg-white cursor-pointer hover:scale-95 transition-transform duration-200">
            {/* Restaurant Image */}
            <div className="relative">
                <img
                    className="w-full h-44 object-cover rounded-2xl"
                    src={
                        "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
                        resData.cloudinaryImageId
                    }
                    alt="restaurant logo"
                />
            </div>

            {/* Card Body */}
            <div className="p-3">
                {/* Restaurant Name */}
                <h3 className="text-lg font-bold text-gray-900 truncate">
                    {resData.name}
                </h3>

                {/* Rating & Delivery Time */}
                <div className="flex items-center gap-1 mt-1 text-sm font-semibold text-gray-700">
                    <span className="text-green-600">⭐</span>
                    <span>{resData.avgRating}</span>
                    <span className="text-gray-400 font-normal mx-1">•</span>
                    <span>{resData.sla?.slaString || "30-40 mins"}</span>
                </div>

                {/* Cuisines */}
                <p className="text-sm text-gray-500 mt-1 truncate">
                    {resData.cuisines.join(", ")}
                </p>

                {/* Area */}
                <p className="text-sm text-gray-500 truncate">
                    {resData.areaName}
                </p>
            </div>
        </div>
    );
}

// Higher Order Component

// input - RestaurantCard =>> RestaurantCardPromoted

export const withPromotedLabel = (CardComponent) => {
    return (props) => {
        return (  
            <div className="relative">
                <CardComponent {...props} />
                <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    Promoted
                </span>
            </div>
        );
    }
}