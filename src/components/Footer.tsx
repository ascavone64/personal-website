import profile from "@content/profile.json";

export default function Footer() {
  return (
    <footer className="border-t border-surface-border/60 px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <p>Built with Next.js &middot; Ask the chatbot anything</p>
      </div>
    </footer>
  );
}
