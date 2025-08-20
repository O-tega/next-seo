export const metadata = {
  title: "Page Not Found | My Awesome Blog",
  description: "The page you are looking for does not exist.",
  twitter: {
    card: "summary_large_image",
    title: "Page Not Found | My Awesome Blog",
    description: "The page you are looking for does not exist.",
  },
};


export default async function NotFound() {
  return (
    <div className="max-w-prose m-auto space-y-5">
      <h1 className="text-3xl text-center font-bold">404 - Page Not Found</h1>
      <p className="text-center">
        The page you are looking for does not exist.
      </p>
    </div>
  );
}