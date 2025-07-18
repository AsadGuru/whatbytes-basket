import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import ProductGrid from "@/components/ProductGrid";
import { useState } from "react";

const Home = () => {
  const [category, setCategory] = useState<string>('all');
  const [price, setPrice] = useState<number>(1000);
  const [search, setSearch] = useState<string>("");

  return (
    <div className="min-h-screen flex flex-col bg-gray-200">
      <Header search={search} setSearch={setSearch} />
      <main className="flex flex-col md:flex-row p-4 gap-4 flex-1">
        <Sidebar
          category={category}
          setCategory={setCategory}
          price={price}
          setPrice={setPrice}
        />
        <div className="flex-1">
          <h1 className="text-2xl text-black font-semibold mb-4">Product Listing</h1>
          <ProductGrid
            category={category}
            price={price}
            search={search}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;