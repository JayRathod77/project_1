import React, { createContext, useState } from "react";
import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import Header from "./components/Header";
import Product from "./pages/Product";
import ProductDetails from "./components/ProductDetails";
import Login from "./pages/Login";

export const userContext = createContext();

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="w-screen h-screen overflow-auto">
      <userContext.Provider value={{ user, setUser }}>
        <Header />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/about" element={<Home />} />
            <Route path="/contact" element={<Home />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </userContext.Provider>
    </div>
  );
}

export default App;
