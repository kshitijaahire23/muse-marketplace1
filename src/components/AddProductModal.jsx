import { useState } from 'react';
import { categories, occasions } from '../data/mockData';
import { useCatalogStore } from '../store/catalogStore';
import { validate, isBlank } from '../utils/validation';

export default function AddProductModal({ sellerId, onClose }) {
  const addProduct = useCatalogStore((s) => s.addProduct);

  const [values, setValues] = useState({
    name: '',
    category: '',
    price: '',
    onSale: false,
    salePrice: '',
    occasions: [],
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const update = (field, value) => setValues((v) => ({ ...v, [field]: value }));

  const toggleOccasion = (id) =>
    setValues((v) => ({
      ...v,
      occasions: v.occasions.includes(id) ? v.occasions.filter((o) => o !== id) : [...v.occasions, id],
    }));

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(values, {
      name: (v) => (isBlank(v) ? 'Give this piece a name.' : null),
      category: (v) => (isBlank(v) ? 'Choose a category.' : null),
      price: (v) => (isBlank(v) ? 'Enter a price.' : Number(v) <= 0 ? 'Price should be more than ₹0.' : null),
      salePrice: (v, all) =>
        all.onSale && (isBlank(v) || Number(v) <= 0)
          ? 'Enter a sale price.'
          : all.onSale && Number(v) >= Number(all.price)
            ? 'Sale price should be less than the regular price.'
            : null,
    });
    if (!imagePreview) nextErrors.image = 'Upload a photo of the piece.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    // Real flow: POST /api/products (server/models/Product.js) with the
    // image uploaded to Cloudinary/S3 first. Simulated here: the product
    // goes straight into the shared catalog store, which is why it shows
    // up immediately on your dashboard, the shop page, category pages,
    // and Best Sellers — same as a real save would.
    setTimeout(() => {
      addProduct({
        _id: `p${Date.now()}`,
        sellerId,
        name: values.name.trim(),
        price: Number(values.price),
        currency: 'INR',
        images: [imagePreview],
        category: values.category,
        occasions: values.occasions,
        onSale: values.onSale,
        salePrice: values.onSale ? Number(values.salePrice) : undefined,
      });
      setSaving(false);
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-plum/50 backdrop-blur-sm" onClick={onClose} />
      <form onSubmit={handleSubmit} noValidate className="relative bg-white rounded-card shadow-soft w-full max-w-lg max-h-[85vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl">Add a product</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-full hover:bg-petal-light flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#341F29" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
          </button>
        </div>

        <div className="mb-4">
          <label className="block">
            <span className="text-xs text-plum/50 mb-1.5 block">Photo</span>
            <div className={`aspect-[4/5] max-w-[160px] rounded-xl border-2 border-dashed flex items-center justify-center overflow-hidden cursor-pointer ${errors.image ? 'border-bloom' : 'border-plum/20 hover:border-rose'}`}>
              {imagePreview ? (
                <img src={imagePreview} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs text-plum/40 text-center px-3">Click to upload a photo</span>
              )}
              <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
            </div>
          </label>
          {errors.image && <span className="field-error-msg">{errors.image}</span>}
        </div>

        <div className="space-y-3">
          <div>
            <input placeholder="Product name" value={values.name} onChange={(e) => update('name', e.target.value)} className={`field ${errors.name ? 'field-error' : ''}`} />
            {errors.name && <span className="field-error-msg">{errors.name}</span>}
          </div>

          <div>
            <select value={values.category} onChange={(e) => update('category', e.target.value)} className={`field ${errors.category ? 'field-error' : ''}`}>
              <option value="">Category</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <span className="field-error-msg">{errors.category}</span>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <input placeholder="Price (₹)" type="number" min="1" value={values.price} onChange={(e) => update('price', e.target.value)} className={`field ${errors.price ? 'field-error' : ''}`} />
              {errors.price && <span className="field-error-msg">{errors.price}</span>}
            </div>
            <label className="flex items-center gap-2 text-sm text-plum/60 px-1">
              <input type="checkbox" checked={values.onSale} onChange={(e) => update('onSale', e.target.checked)} className="accent-rose w-4 h-4" />
              On sale
            </label>
          </div>

          {values.onSale && (
            <div>
              <input placeholder="Sale price (₹)" type="number" min="1" value={values.salePrice} onChange={(e) => update('salePrice', e.target.value)} className={`field ${errors.salePrice ? 'field-error' : ''}`} />
              {errors.salePrice && <span className="field-error-msg">{errors.salePrice}</span>}
            </div>
          )}

          <div>
            <span className="text-xs text-plum/50 mb-1.5 block">Occasions (optional)</span>
            <div className="flex flex-wrap gap-2">
              {occasions.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => toggleOccasion(o.id)}
                  className={`px-3 py-1.5 rounded-pin text-xs font-medium transition-colors ${
                    values.occasions.includes(o.id) ? 'bg-rose text-white' : 'bg-petal-light text-plum/60 hover:bg-petal'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary w-full mt-6 disabled:opacity-60">
          {saving ? 'Saving…' : 'Add product'}
        </button>
      </form>
    </div>
  );
}
