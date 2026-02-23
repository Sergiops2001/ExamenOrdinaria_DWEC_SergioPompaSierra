import { Product } from "@/interfaces/product";
import { Card, CardBody, CardHeader, CardFooter } from "@heroui/card";
import { Image } from "@heroui/image";
import { Button } from "@heroui/button";
import { useRouter } from "next/navigation";

interface ProductCardProps {
    // prop para recibir el producto 
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    // definimos el router 
    const router = useRouter();
    // definimos una funcion para manejar ver detalles
    const handleDetalles = (id: number) => {
        router.push(`/products/${id}`);
    }
    return (
        <Card className="w-full h-full flex flex-col shadow-lg hover:shadow-2xl transition-shadow duration-300 border-none bg-content1/50 backdrop-blur-md bg-gradient-to-br from-gray-200 to-gray-400">
            <CardHeader className="flex-col !items-start px-4 pt-4">
                <h2 className="font-bold text-2xl tracking-tight">{product.name}</h2>
                <p className="text-default-500 text-sm line-clamp-3 mb-4 leading-relaxed">{product.category}</p>
            </CardHeader>
            <CardBody className="overflow-visible py-2 flex-grow">
                <div className="relative w-full aspect-video mb-4 overflow-hidden rounded-xl bg-black/20">
                    <Image
                        isZoomed
                        alt={product.name}
                        className="object-cover w-full h-full"
                        src={product.img_url}
                        width="100%"
                    />
                </div>
            </CardBody>
            <CardFooter className="px-4 pb-4 pt-0">
                <div className="flex w-full justify-between gap-2">
                    <Button color="primary" variant="flat" className="w-full"
                        onPress={() => handleDetalles(product.id)}>
                        Ver Detalles
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
}