// Public URL of an image in the site-images bucket. Swap an image by
// re-uploading a file with the same name; no deploy needed.
// Built by hand so that showing an image does not load the Supabase client.
export function siteImage(name: string) {
  return `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/site-images/${name}`
}
