import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "./CartContext";
import { Search, ShoppingCart } from "lucide-react";
import data from "../data/products.json";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  description?: string;
};

type HeaderProps = {
  search: string;
  setSearch: (s: string) => void;
};

const Header = ({ search, setSearch }: HeaderProps) => {
  const { cart } = useCart();
  const [filtered, setFiltered] = useState<Product[]>([]);

  useEffect(() => {
    if (search.trim() === "") {
      setFiltered([]);
    } else {
      setFiltered(
        (data as Product[]).filter((p) =>
          p.title.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [search]);

  return (
    <header className="bg-blue-900 text-white px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-3xl font-semibold">
        Logo
      </Link>

      <div className="relative flex items-center">
        <input
          type="text"
          placeholder="Search for Products"
          className="pr-2 px-4 py-2 rounded text-gray-200"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="absolute right-2 cursor-pointer">
          <Search size={24} />
        </span>
        {search && filtered.length > 0 && (
          <div className="absolute top-full left-0 w-full bg-white text-black rounded shadow-lg z-10 mt-2">
            {filtered.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="block px-4 py-2 hover:bg-gray-200"
              >
                {product.title}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center space-x-4">
        <Link href="/cart" className="relative flex items-center space-x-3">
          <span className="text-xl font-medium">Cart</span>
          <span className="relative">
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                {cart.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            )}
          </span>
        </Link>
        <div className="w-8 h-8 rounded-full bg-white" />
      </div>
    </header>
  );
};

export default Header;