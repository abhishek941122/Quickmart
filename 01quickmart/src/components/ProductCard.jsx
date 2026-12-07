import { useCartStore } from "../store/cartStore";

export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover bg-gray-100"
      />
      <div className="p-3">
        <p className="text-xs text-gray-500 mb-1">{product.unit}</p>
        <h3 className="font-medium text-sm leading-tight mb-2 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <span className="font-bold">₹{product.price}</span>
          <button
            onClick={() => addItem(product)}
            className="bg-green-600 text-white text-sm px-3 py-1.5 rounded-lg font-medium hover:bg-green-700"
          >
            ADD
          </button>
        </div>
      </div>
    </div>
  );
}