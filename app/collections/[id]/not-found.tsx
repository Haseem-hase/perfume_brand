import NotFoundView from "@/components/Layout/NotFoundView";

export default function PerfumeNotFound() {
  return (
    <NotFoundView
      line1="The fragrance you are looking for is missing,"
      line2="explore the rest of our collection."
      ctaLabel="Back to Collection"
      ctaHref="/collections"
    />
  );
}
