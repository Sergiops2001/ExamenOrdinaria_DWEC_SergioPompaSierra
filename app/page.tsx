"use client";
import { getAllProducts } from "@/services/api";
import { Product } from "@/interfaces/product";
import ProductCard from "@/components/productCard";
import { useState, useEffect } from "react";



export default function Home() {
  // estados necesarios 
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);


  // useEffect para cargar los productos 
  useEffect(() => {
    const cargarProductos = async () => {
      try {
        // llamamos a getAll   
        const data = await getAllProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error al cargar los productos", error);
      } finally {
        setLoading(false);
      }
    }
    cargarProductos();
  }, []);


  // renderizado condicional 
  if (loading) {
    return <div className="flex flex-col items-center justify-center">Cargando productos...</div>
  }
  return (
    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <h1 className="text-4xl font-bold">Bienvenido a Home</h1>
      <p className="text-center text-2xl font-bold mb-8">Encuentra todo tipo de productos en nuestra web, ¿a que estas esperando?</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}


