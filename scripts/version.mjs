// Packaging-only builds on the next dist-tag keep the released CLI's provenance.
export function matchesGenerator(version, generator) {
  if (typeof version !== "string" || !generator) return false;
  if (version === generator) return true;
  const packaging = /^(\d+\.\d+\.\d+)-next\.(?:0|[1-9]\d*)$/.exec(version);
  return packaging !== null && packaging[1] === generator;
}
