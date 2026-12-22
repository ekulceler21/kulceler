import { Link } from "react-router";
import { Info } from "@/pages/Info";

const updated = "Son güncelleme: 22 Aralık 2026";

const questions = [
  { question: "Mutfak eviyesinin ölçüleri nedir?", answer: "İç ölçüler 48 × 40 cm, dış ölçüler 51,5 × 43,5 cm; iç derinlik 15 cm, dış derinlik 17 cm'dir." },
  { question: "Banyo lavabosunun ölçüleri nedir?", answer: "İç ölçüler 55 × 36 cm, dış ölçüler 59 × 40 cm; iç derinlik 10,5 cm, dış derinlik 12 cm'dir." },
  { question: "Modeller hem mutfak hem banyo için var mı?", answer: "Evet. Koleksiyondaki 12 modelin her biri mutfak eviyesi ve banyo lavabosu olarak sunulur." },
  { question: "Fiyat ve stok bilgisine nasıl ulaşırım?", answer: "İlgilendiğiniz modelin adını ve renk kodunu belirterek WhatsApp veya e-posta üzerinden teklif isteyin." },
] as const;

export function FAQ() {
  return (
    <Info title="Sık sorulan sorular">
      <p>Külçeler Marble'ın mutfak eviyesi ve banyo lavabosu ölçüleri ile teklif süreci hakkında kısa yanıtlar burada. Model seçimi için <Link className="underline" to="/koleksiyon">koleksiyona</Link> göz atabilirsiniz.</p>
      {questions.map(({ question, answer }) => (
        <section key={question} className="border-t border-border pt-5">
          <h2 className="font-display text-xl text-ice">{question}</h2>
          <p className="mt-2">{answer}</p>
        </section>
      ))}
      <p className="text-sm text-muted">{updated}</p>
    </Info>
  );
}

export const faqStructuredData = questions.map(({ question, answer }) => ({
  "@type": "Question",
  name: question,
  acceptedAnswer: { "@type": "Answer", text: answer },
}));
