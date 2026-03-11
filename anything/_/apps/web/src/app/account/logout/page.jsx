import useAuth from "@/utils/useAuth";

function LogoutPage() {
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut({
      callbackUrl: "/",
      redirect: true,
    });
  };

  return (
    <div
      className="flex min-h-screen w-full items-center justify-center p-4"
      style={{ backgroundColor: "#F8FAFC" }}
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg text-center">
        <h1 className="mb-4 text-2xl font-bold" style={{ color: "#1A1A2E" }}>
          Sign Out
        </h1>
        <p className="mb-8 text-sm" style={{ color: "#B0BEC5" }}>
          Are you sure you want to sign out?
        </p>
        <button
          onClick={handleSignOut}
          className="w-full rounded-xl px-4 py-3.5 text-base font-semibold text-white transition-opacity"
          style={{ backgroundColor: "#6EC6FF" }}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}

export default LogoutPage;
