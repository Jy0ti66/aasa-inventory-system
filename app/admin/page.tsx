export default function AdminPage() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-2 gap-6">
        <div className="border p-6 rounded-lg">
          <h2 className="text-xl font-semibold">
            Total Products
          </h2>

          <p className="text-3xl mt-2">
            2
          </p>
        </div>

        <div className="border p-6 rounded-lg">
          <h2 className="text-xl font-semibold">
            Total Orders
          </h2>

          <p className="text-3xl mt-2">
            5
          </p>
        </div>
      </div>
    </main>
  );
}