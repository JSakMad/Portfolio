/** GitHub Pages asset helper: respects the repository base path in production builds. */
export function assetPath(filename: string) {
  return `${import.meta.env.BASE_URL}assets/${filename}`;
}
