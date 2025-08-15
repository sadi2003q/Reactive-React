const List = (props) => {
  const itemList = props.items;

  // Filter fruits with calories above 100
  const filteredFruits = itemList.filter(fruit => fruit.calories > 100);

  // Sort by calories ascending
  filteredFruits.sort((a, b) => a.calories - b.calories);

  // Map to list items
  const listItems = filteredFruits.map(fruit => (
    <li
      key={fruit.id}
      className="text-white bg-green-600 rounded px-2 py-1 my-1"
    >
      {fruit.name} : <b>{fruit.calories}</b> cal
    </li>
  ));

  return (
    <div className="my-6 p-4 rounded shadow-md">
      <h2 className="text-2xl font-bold text-yellow-100 mb-3 uppercase tracking-wide">
        {props.categories}
      </h2>
      <ol className="list-decimal list-inside space-y-2">
        {listItems.length > 0 ? listItems : <p className="text-gray-300">No items to display</p>}
      </ol>
    </div>
  );
};

export default List;
