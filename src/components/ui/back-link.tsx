import Link from "next/link";

export function BackLink() {
  return (
    <nav className="pb-4 pt-8">
      <Link
        href="/"
        className="text-sm font-medium text-muted underline-offset-4 hover:text-foreground hover:underline"
      >
        ← Back
      </Link>
    </nav>
  );
}
