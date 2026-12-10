import { SHOW_DRAFT_MARKS } from "../site";

// A note to the founders. Shown in the preview, left out of the production build.
export default function Draft({ children }: { children: React.ReactNode }) {
  if (!SHOW_DRAFT_MARKS) return null;
  return (
    <p className="inline-block border border-dashed border-current px-2.5 py-1 text-sm opacity-80">
      To confirm: {children}
    </p>
  );
}
