import { X, Star } from 'lucide-react';
import type { Product } from '../../types';

const ProductModal = ({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-4xl rounded-2xl bg-white shadow-2xl animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full text-white bg-black p-2 hover:bg-red-100 hover:text-red-500 hover:border hover:border-red-500 transition-all duration-200 hover:cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="grid md:grid-cols-2 gap-6 p-6">
          <div className="aspect-square overflow-hidden rounded-xl bg-slate-100">
            <img
              src={product.images?.[0] || product.thumbnail}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-400">
                {product.category}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                {product.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                {product.description}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xl font-bold text-slate-900">
                ₹{product.price}
              </span>
              <span className="text-sm text-emerald-600 font-semibold">
                {product.discountPercentage}% OFF
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Star size={16} className="text-amber-400" fill="currentColor" />
              {product.rating} Rating
            </div>

            <div className="text-sm">
              <span className="font-medium">Stock:</span>{' '}
              {product.stock > 0 ? (
                <span className="text-emerald-600">In Stock ({product.stock})</span>
              ) : (
                <span className="text-red-600">Out of Stock</span>
              )}
            </div>

            <div className="text-sm text-slate-600">
              <div>
                <span className="font-medium">Brand:</span> {product.brand}
              </div>
              <div>
                <span className="font-medium">SKU:</span> {product.sku}
              </div>
            </div>

            {product.dimensions && (
              <div className="text-sm text-slate-600">
                <span className="font-medium">Dimensions:</span>{' '}
                {product.dimensions.width}W × {product.dimensions.height}H ×{' '}
                {product.dimensions.depth}D
              </div>
            )}

            <div className="text-sm text-slate-600">
              {product.shippingInformation}
            </div>

            <div className="text-sm text-slate-600">
              {product.warrantyInformation}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
