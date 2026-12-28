import ItemList from "./ItemList";

const RestaurantCategory = ({ data, showItems, setShowIndex }) => {
  const itemCards = data?.itemCards || [];

  return (
    <div className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-4 rounded-xl">
      {/* Category Header */}
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={setShowIndex}
      >
        <span className="font-bold text-lg text-gray-900">
          {data?.title} ({itemCards.length})
        </span>
        <span>{showItems ? "⬆️" : "⬇️"}</span>
      </div>

      {/* Item Cards List */}
      {showItems && <ItemList items={itemCards} />}
    </div>
  );
};

export default RestaurantCategory;
