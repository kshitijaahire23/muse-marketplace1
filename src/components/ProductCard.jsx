import { useCatalogStore } from '../store/catalogStore';
import { useCartStore } from '../store/cartStore';

function formatINR(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}

export default function ProductCard({ product }) {
  const addItem = useCartStore((s) => s.addItem);
  const seller = useCatalogStore((s) => s.getSeller(product.sellerId));

  return (
    <div className="group">
      <div className="relative aspect-[4/5] rounded-card overflow-hidden bg-petal-light mb-3">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {product.onSale && (
          <span className="absolute top-3 left-3 eyebrow bg-rose text-white rounded-pin px-2.5 py-1">
            Sale
          </span>
        )}
        <button
          onClick={() => addItem(product._id)}
          className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm text-plum text-xs font-medium rounded-pin py-2.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
        >
          Add to cart
        </button>
      </div>
      <p className="text-sm font-medium leading-snug truncate">{product.name}</p>
      {seller && <p className="text-xs text-plum/45">{seller.shopName}</p>}
      <div className="flex items-center gap-2 mt-0.5">
        {product.onSale ? (
          <>
            <span className="text-sm font-medium text-rose-dark">{formatINR(product.salePrice)}</span>
            <span className="text-xs text-plum/35 line-through">{formatINR(product.price)}</span>
          </>
        ) : (
          <span className="text-sm text-plum/60">{formatINR(product.price)}</span>
        )}
      </div>
    </div>
  );
}
