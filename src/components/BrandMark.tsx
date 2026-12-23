// Plan A. Keep these paths in the same 64-unit square for the site and image responses.
export const C_PATH =
  "M63 4H29C13 4 1 16 1 32c0 14 9 25 22 27V46c-6-2-10-7-10-14 0-9 7-16 16-16h27Z";
export const F_PATH = "M28 21H60L54 32H40V37H53L47 47H40V60H28Z";

export function BrandMark({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64">
      <path d={C_PATH} fill="#eff9f3" />
      <path d={F_PATH} fill="#46d6a8" />
    </svg>
  );
}
