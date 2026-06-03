export default function ProductsPage() {
  const products = [
    {
      name: "Chemical Powder",
      price: "₹500/kg",
    },
    {
      name: "Liquid Solution",
      price: "₹250/L",
    },
  ];

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Products
      </h1>

      <div className="space-y-4">
        {products.map((product, index) => (
          <div
            key={index}
            className="border p-4 rounded-lg"
          >
            <h2 className="text-xl font-semibold">
              {product.name}
            </h2>

            <p>{product.price}</p>
          </div>
        ))}
      </div>
    </main>
  );
}