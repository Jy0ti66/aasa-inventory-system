export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="border p-8 rounded-lg w-[350px]">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-4 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-4 rounded"
        />

        <button className="bg-black text-white w-full p-2 rounded">
          Login
        </button>
      </div>
    </main>
  );
}