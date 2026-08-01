export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-zinc-900 p-8 rounded-lg w-96">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Create Account
        </h1>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded bg-zinc-800"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded bg-zinc-800"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded bg-zinc-800"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 p-3 rounded hover:bg-blue-700"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}