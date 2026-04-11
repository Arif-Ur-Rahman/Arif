import Image from "next/image";
import Link from "next/link";
import { FiCalendar, FiMessageCircle, FiUser, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { posts } from "@/lib/site";

export const metadata = {
  title: "Blog — Gerold",
  description: "Articles on design, development, and the craft of building for the web.",
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Breadcrumb title="Blog" current="Blog" />
        <section className="section">
          <div className="mx-auto max-w-3xl px-5">
            <div className="space-y-12">
              {posts.map((p) => (
                <article
                  key={p.slug}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-bg-2/50"
                >
                  <Link
                    href={`/blog`}
                    className="relative block aspect-[16/9] overflow-hidden"
                  >
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(min-width: 768px) 768px, 100vw"
                      className="object-cover transition duration-500 hover:scale-105"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase text-white">
                      {p.category}
                    </span>
                  </Link>

                  <div className="p-8">
                    <div className="flex flex-wrap gap-5 text-sm text-body/70">
                      <span className="flex items-center gap-2">
                        <FiUser className="h-4 w-4" /> By Admin
                      </span>
                      <span className="flex items-center gap-2">
                        <FiCalendar className="h-4 w-4" /> {p.date}
                      </span>
                      <span className="flex items-center gap-2">
                        <FiMessageCircle className="h-4 w-4" /> Comments (3)
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-bold text-white hover:text-primary md:text-3xl">
                      <Link href="/blog">{p.title}</Link>
                    </h2>
                    <p className="mt-4 text-body/80">{p.excerpt}</p>
                    <Link
                      href="/blog"
                      className="mt-6 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
                    >
                      Read more
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <nav className="mt-14 flex items-center justify-center gap-3">
              <PageBtn>
                <FiArrowLeft />
              </PageBtn>
              <PageBtn>1</PageBtn>
              <PageBtn active>2</PageBtn>
              <PageBtn>3</PageBtn>
              <PageBtn>
                <FiArrowRight />
              </PageBtn>
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function PageBtn({
  children,
  active,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <button
      className={`grid h-11 min-w-[44px] place-items-center rounded-full px-4 text-sm font-semibold transition ${
        active
          ? "bg-primary text-white"
          : "border border-white/10 text-body hover:border-primary hover:text-primary"
      }`}
    >
      {children}
    </button>
  );
}
