// app/error-server/page.tsx

async function fetchDataThatFails() {
  // Simulate a failed API call
  console.log("🚨 Simulating server error...");
  throw new Error("❌ Server-side error: Failed to fetch data");
}

export default async function ErrorServerPage() {
  // This will throw an error during server rendering
  const data = await fetchDataThatFails();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Error Server Page</h1>
    </main>
  );
}
