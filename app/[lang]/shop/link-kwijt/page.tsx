import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LinkKwijtForm from "../../../../components/shop/LinkKwijtForm";
import { shopUi } from "../../../../lib/data/ui-shop";
import { site } from "../../../../lib/data/site";
import { isLocale } from "../../../../lib/i18n";
import { localeAlternates } from "../../../../lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: shopUi[lang].lost.metaTitle,
    description: shopUi[lang].lost.metaDescription,
    alternates: localeAlternates(lang, "/shop/link-kwijt"),
  };
}

export default async function LinkKwijtPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = shopUi[lang].lost;

  return (
    <div className="bg-shop-bg text-shop-ink">
      <div className="mx-auto w-full max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
        <h1 className="font-display text-[2.25rem] leading-tight text-shop-heading sm:text-[2.75rem]">{copy.heading}</h1>
        <p className="mt-5 text-shop-body text-shop-muted">
          {copy.intro}
        </p>
        <div className="mt-8">
          <LinkKwijtForm lang={lang} />
        </div>
        <p className="mt-10 border-t border-shop-border pt-8 text-shop-body text-shop-muted">
          {copy.helpPrefix}{" "}
          <a href={`mailto:${site.email}`} className="text-shop-heading underline underline-offset-4">
            {site.email}
          </a>
          {copy.helpSuffix}
        </p>
      </div>
    </div>
  );
}
