"use client";
// pagina de detalles del producto 
import { Card, CardBody, CardHeader, CardFooter } from "@heroui/card";
import { Image } from "@heroui/image";
import { Button } from "@heroui/button";
import { useRouter } from "next/navigation";
import { useState, useEffect, use } from "react";
import { Product } from "@/interfaces/product";
import { getProductById } from "@/services/api";
// props
interface ProductPageProps {
    params: Promise<{ id: string }>;
}
export default function ProductPage({ params }: ProductPageProps) {
    const { id } = use(params);
    // definicion de estados  
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    // definicion del router  
    const router = useRouter();
    // useEffect para obtener el producto por id
    useEffect(() => {
        const detallesProducto = async () => {
            try {
                const data = await getProductById(Number(id));
                setProduct(data);

            } catch (error) {
                console.error("Error al obtener el producto:", error);
            }
            finally {
                setLoading(false);
            }
        }
        detallesProducto();
    }, [id]);
    // funcion handle Volver home 
    const handleVolverHome = () => {
        router.push("/");
    }
    // renderizado condicional
    if (loading) {
        return <div>Cargando...</div>;
    }
    if (!product) {
        return <div>Producto no encontrado</div>;

    }

    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-center text-2xl font-bold mb-8 ">Detalles del producto {product.name}</h1>
            <Card className="w-full h-full flex flex-col shadow-lg hover:shadow-2xl transition-shadow duration-300 border-none bg-content1/50 backdrop-blur-md text-center text-align-center align-items-center bg-gradient-to-br from-gray-200 to-gray-400 mb-8">
                <CardHeader className="flex-col !items-start px-4 pt-4">
                    <h2 className="font-bold text-2xl tracking-tight text-center mb-4 mt-4">{product.name}</h2>
                </CardHeader>
                <CardBody className="overflow-visible py-2 flex-grow">
                    <div className="relative w-full aspect-video mb-4 overflow-hidden rounded-xl bg-black/20">
                        <Image
                            isBlurred
                            alt={product.name}
                            className="object-cover w-full h-full"
                            src={product.img_url}
                            width="100%"
                        />
                    </div>
                    <p className="text-default-500 text-sm line-clamp-3 mb-4 leading-relaxed">
                        {product.description}
                    </p>
                    <p className="text-default-500">Categoria: {product.category}</p>
                    <p className="text-default-500">Disponibilidad: {product.available ? <span className="text-green-500">Disponible</span> : <span className="text-red-500">No disponible</span>}</p>
                    <p className="text-default-500">ID: {product.id}</p>
                    <p className="text-default-500">URL de la imagen: {product.img_url}</p>
                </CardBody>
                <CardFooter className="px-4 pb-4 pt-0">
                    <div className="flex w-full justify-between gap-2">
                        <Button
                            color="primary"
                            variant="flat"
                            onPress={handleVolverHome}
                            className="w-min-full">
                            Volver al home
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </div>




    );
}
