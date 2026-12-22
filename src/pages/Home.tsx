import { Link } from "react-router";
import { ScrollHero } from "@/components/home/ScrollHero";
import { ProductGrid } from "@/components/product/ProductCard";
import { publishedProducts } from "@/data/products";
import { STORE } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { asset } from "@/lib/asset";

export function Home() {
  const featured = publishedProducts.filter((p) => p.featured);

  return (
    <>
      <ScrollHero />

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.28em] text-muted uppercase">Seçkiler</p>
            <h2 className="font-display mt-2 text-3xl md:text-4xl">Öne çıkan modeller</h2>
          </div>
          <Link to="/koleksiyon" className="text-sm tracking-wide text-silver underline-offset-4 hover:underline">
            Tümünü gör
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      <section id="hakkimizda" className="scroll-mt-20 border-t border-border bg-space py-28 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
            <div className="max-w-3xl">
              <h2 className="text-xs tracking-[0.3em] text-silver uppercase">Hakkımızda / Üretim</h2>
              <h3 className="font-display mt-4 text-4xl text-ice md:text-6xl">
                İçte taş.
                <br />
                Dışta farklı bir yapı.
              </h3>
              <p className="mt-6 text-[18px] leading-relaxed text-soft">
                {STORE.demoNotice}
              </p>
            </div>
            <div className="flex-shrink-0 self-center md:self-start pt-2 flex flex-col items-center md:items-end gap-6">
              <img
                src={asset("/media/logo.svg")}
                alt="Logo"
                className="h-24 w-auto object-contain brightness-0 invert opacity-90"
              />
              <div className="grid grid-cols-4 gap-4 items-center justify-items-center max-w-[280px]">
                <img src={asset("/media/silestone22.png")} alt="Silestone" className="h-6 w-auto object-contain brightness-0 invert opacity-80" />
                <img src={asset("/media/grado2.png")} alt="Grado" className="h-6 w-auto object-contain brightness-0 invert opacity-80" />
                <img src={asset("/media/full-logo.png")} alt="Full" className="h-6 w-auto object-contain brightness-0 invert opacity-80" />
                <img src={asset("/media/coante.png")} alt="Coante" className="h-6 w-auto object-contain brightness-0 invert opacity-80" />
                <img src={asset("/media/cimstone-logo-600.png")} alt="Cimstone" className="h-6 w-auto object-contain brightness-0 invert opacity-80" />
                <img src={asset("/media/maestro.png")} alt="Maestro" className="h-6 w-auto object-contain brightness-0 invert opacity-80" />
                <img src={asset("/media/calisco_logo_ing.png")} alt="Calisco" className="h-6 w-auto object-contain brightness-0 invert opacity-80" />
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <section id="kuvars-eviye" className="scroll-mt-24 border border-border bg-graphite p-8">
              <h3 className="font-display text-2xl text-ice">Kuvars eviye nedir?</h3>
              <p className="mt-4 text-base leading-relaxed text-soft">Kuvars eviye, görünen iç yüzeyinde kuvars malzemesi kullanılan bir eviye türüdür. Renk ve damar görünümü seçilen kuvars yüzeye göre değişir. Külçeler Marble'ın modelleri hem mutfak eviyesi hem banyo lavabosu olarak sunulur. Bir model seçerken yüzey renginin yanında ürünün iç ve dış ölçülerini de kontrol edin; uygulama uygunluğu için proje ölçülerinizi bizimle paylaşın.</p>
            </section>
            <section id="is-birligi" className="scroll-mt-24 border border-border bg-graphite p-8">
              <h3 className="font-display text-2xl text-ice">Üreticiler için iş birliği</h3>
              <p className="mt-4 text-base leading-relaxed text-soft">Tezgâh üreticileri ve uygulamacılar, projelerine uygun mutfak eviyesi veya banyo lavabosunu seçmek için model adını, renk kodunu ve ölçü ihtiyaçlarını iletebilir. İç ve dış ölçüleri proje çizimiyle birlikte değerlendirerek montaj uyumunu ve teklif koşullarını görüşebiliriz. İlgilendiğiniz modeli <Link className="text-ice underline underline-offset-4" to="/koleksiyon">koleksiyondan</Link> seçip <Link className="text-ice underline underline-offset-4" to="/iletisim">bizimle iletişime geçin</Link>.</p>
            </section>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <div className="border border-border bg-graphite overflow-hidden flex flex-col">
              <div className="aspect-[16/9] w-full bg-slate relative">
                <img src={asset("/media/card-1.jpg")} alt="İç Yüzey Kuvars" className="h-full w-full object-cover" />
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs tracking-[0.2em] text-silver uppercase">01 / İç Yüzey</p>
                  <h3 className="font-display mt-3 text-2xl text-ice">Kuvars</h3>
                  <p className="mt-4 text-sm leading-relaxed text-soft">
                    Damar karakteri, renk ve yüzey etkisi ürünün görünen iç bölümünde öne çıkar.
                  </p>
                </div>
              </div>
            </div>
            <div className="border border-border bg-graphite overflow-hidden flex flex-col">
              <div className="aspect-[16/9] w-full bg-slate relative">
                <img src={asset("/media/card-2.jpg")} alt="Dış Yapı Epoksi ve elyaf" className="h-full w-full object-cover" />
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs tracking-[0.2em] text-silver uppercase">02 / Dış Yapı</p>
                  <h3 className="font-display mt-3 text-2xl text-ice">Epoksi ve elyaf</h3>
                  <p className="mt-4 text-sm leading-relaxed text-soft">
                    Dış gövde damarsız kompozit yapıdadır.
                  </p>
                </div>
              </div>
            </div>
            <div className="border border-border bg-graphite overflow-hidden flex flex-col">
              <div className="aspect-[16/9] w-full bg-slate relative">
                <img src={asset("/media/card-3.jpg")} alt="İş Birliği Üreticiye yönelik" className="h-full w-full object-cover" />
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs tracking-[0.2em] text-silver uppercase">03 / İş Birliği</p>
                  <h3 className="font-display mt-3 text-2xl text-ice">Üreticiye yönelik</h3>
                  <p className="mt-4 text-sm leading-relaxed text-soft">
                    Tezgâh üreticileri ve uygulamacılar için malzeme ve proje ihtiyaçlarına göre görüşme olanağı.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <a
              href={whatsappUrl("Merhaba, tezgâh üreticisi / uygulamacıyım. Özel kuvars eviye projeleri hakkında görüşmek istiyorum.")}
              className="inline-flex h-14 items-center justify-center bg-ice px-8 text-sm tracking-[0.16em] text-obsidian uppercase transition hover:bg-white"
              target="_blank"
              rel="noreferrer"
            >
              Proje ve İş Birliği İçin Görüşün
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
