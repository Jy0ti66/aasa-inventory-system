export default function OrdersPage() {
  const orders = [
    {
      product: "Chemical Powder",
      quantity: "2 kg",
      total: "₹1000",
    },
    {
      product: "Liquid Solution",
      quantity: "5 L",
      total: "₹1250",
    },
  ];

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Orders
      </h1>

      <div className="space-y-4">
        {orders.map((order, index) => (
          <div
            key={index}
            className="border p-4 rounded-lg"
          >
            <h2 className="text-xl font-semibold">
              {order.product}
            </h2>

            <p>Quantity: {order.quantity}</p>

            <p>Total: {order.total}</p>
          </div>
        ))}
      </div>
    </main>
  );
}