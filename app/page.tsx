"use client";
import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [inventory, setInventory] = useState<any[]>([]);

  const searchEbay = async () => {
    const res = await fetch(`/api/ebay?q=${query}`);
    const data = await res.json();
    setResults(data.items || []);
  };

  const addToInventory = (item: any) => {
    setInventory([...inventory, item]);
  };

  return (
    <main style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>CardVault AI Dashboard</h1>

      <h2>🔍 Search eBay</h2>
      <input
        placeholder="Search card..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={searchEbay}>Search</button>

      <div>
        {results.map((item, i) => (
          <div key={i} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
            <p><strong>{item.title}</strong></p>
            <p>${item.price?.value}</p>
            <button onClick={() => addToInventory(item)}>
              Add to Inventory
            </button>
          </div>
        ))}
      </div>

      <h2>📦 Inventory</h2>
      {inventory.map((item, i) => (
        <div key={i}>
          {item.title} - ${item.price?.value}
        </div>
      ))}
    </main>
  );
}
