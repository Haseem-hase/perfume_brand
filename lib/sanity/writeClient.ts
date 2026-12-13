import { createClient, type SanityClient } from "@sanity/client";

if (typeof window !== "undefined") {
  throw new Error("lib/sanity/writeClient.ts must only be used on the server.");
}

let cachedWriteClient: SanityClient | null = null;

export function getSanityWriteClient(): SanityClient {
  if (cachedWriteClient) {
    return cachedWriteClient;
  }

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION;
  const token = process.env.SANITY_API_WRITE_TOKEN;

  if (!projectId || !dataset || !apiVersion) {
    throw new Error("Sanity project configuration is incomplete.");
  }

  if (!token) {
    throw new Error("SANITY_API_WRITE_TOKEN is not configured.");
  }

  cachedWriteClient = createClient({
    projectId,
    dataset,
    apiVersion,
    token,
    useCdn: false,
    perspective: "published",
  });

  return cachedWriteClient;
}
