import Image from "next/image";
import Link from "next/link";
import GuideNav from "@/components/guide/GuideNav";

/** A page with only a message, for a link that can't be shown. */
export default function Notice({ title, body }: { title: string; body: string }) {
  return (
    <div className="min-h-screen bg-background text-dark">
      <GuideNav />
      <main className="mx-auto flex max-w-[680px] flex-col items-center gap-6 px-4 pb-16 pt-16 text-center">
        <Image src="/logo.png" alt="Safar" width={64} height={64} className="rounded-2xl" />
        <div className="flex flex-col gap-2">
          <h1 className="font-headline text-4xl font-extrabold uppercase tracking-tight">
            {title}
          </h1>
          <p className="text-muted">{body}</p>
        </div>
        <Link href="/" className="text-sm text-accent underline underline-offset-4">
          Learn more about Safar
        </Link>
      </main>
    </div>
  );
}
