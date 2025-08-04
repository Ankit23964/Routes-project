
export async function getStaticProps() {
  console.log("⚠️ Running getStaticProps in App Router (should error)");

  return {
    props: {
      message: "Hello from getStaticProps in App Router!",
    },
    revalidate: 60,
  };
}

export default function StaticErrorPage({ message }: { message: string }) {
  return <h1>{message}</h1>;
}
