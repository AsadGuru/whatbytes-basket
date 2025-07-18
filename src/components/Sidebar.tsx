type SidebarProps = {
  category: string;
  setCategory: (c: string) => void;
  price: number;
  setPrice: (p: number) => void;
};

const Sidebar = ({ category, setCategory, price, setPrice }: SidebarProps) => {
  return (
    <div className="w-full md:w-64 p-4 border rounded bg-black">
      <h2 className="font-semibold mb-2">Filters</h2>
      <div className="mb-4">
        <h3 className="font-medium">Category</h3>
        <div className="space-y-1 mt-1">
          {['all', 'Electronics', 'Clothing', 'Home Appliances', 'Sports'].map(c => (
            <div key={c}>
              <input
                type="radio"
                name="category"
                value={c}
                checked={category === c}
                onChange={() => setCategory(c)}
              />
              <label className="ml-2">{c}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-medium">Price</h3>
        <input
          type="range"
          min="0"
          max="1000"
          value={price}
          onChange={e => setPrice(Number(e.target.value))}
          className="w-full"
        />
        <p>${price}</p>
      </div>
    </div>
  );
};

export default Sidebar;