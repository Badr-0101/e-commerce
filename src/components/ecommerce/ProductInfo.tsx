

type TProdcutPops = {
    title: string,
    img: string,
    price: number,
    children: React.ReactNode,
    tailwindcss: string,
}
function ProductInfo({title,img,price,children,tailwindcss}:TProdcutPops) {
    return (
    <div className={`${tailwindcss}`}>
        <div className="">
            <img
                className="w-32 h-32 object-contain"
                src={img}
                alt={title}
            />
        </div>
        <div className="flex justify-center items-center flex-col">
            <h2 className="font-semibold text-lg text-gray-800 mb-1 line-clamp-1">
            {title}
            </h2>

                <h3 className="text-blue-600 font-bold text-md mb-2">
            {price} EGP
                </h3>
                  {children}
        </div>

          
    </div>
  )
}

export default ProductInfo
