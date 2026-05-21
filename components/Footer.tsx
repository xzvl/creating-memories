import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant/20">
      <div className="max-w-container-max mx-auto px-margin-desktop py-12 flex flex-col items-center gap-10">
        <Image src="/assets/logo.webp" alt="Creating Memories by Lani Carreon" width={160} height={60} className="object-contain" />

        <div className="flex gap-6">
          <Link
            href="https://www.facebook.com/profile.php?id=100091521438253"
            className="w-10 h-10 border border-outline-variant/30 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
            </svg>
          </Link>
        </div>
      </div>
    </footer>
  );
}
