import NotFoundView from "@/components/Layout/NotFoundView";

export default function GlobalNotFound() {
  return (
    <NotFoundView
      line1="The page you are looking for is missing,"
      line2="explore our signature scents instead."
      ctaLabel="Go Back Home"
      ctaHref="/"
    />
  );
}
