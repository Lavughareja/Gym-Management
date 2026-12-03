import { useEffect, useState } from "react";
import { fetchPublicFaqsApi } from "@/features/super-admin/superAdminApi";
import { GENERAL_FAQS } from "../content/faqs";

type Faq = { q: string; a: string };

/** Built-in FAQs plus any published from Super Admin → FAQ Management (deduplicated by question). */
export function usePublicFaqs(): Faq[] {
  const [faqs, setFaqs] = useState<Faq[]>(GENERAL_FAQS);

  useEffect(() => {
    let alive = true;
    fetchPublicFaqsApi()
      .then((res) => {
        const remote: Faq[] = (res.data?.faqs ?? [])
          .filter((f: { question?: string; answer?: string }) => f.question && f.answer)
          .map((f: { question: string; answer: string }) => ({ q: f.question, a: f.answer }));
        if (!alive || remote.length === 0) return;
        const seen = new Set(GENERAL_FAQS.map((f) => f.q.toLowerCase()));
        setFaqs([...GENERAL_FAQS, ...remote.filter((f) => !seen.has(f.q.toLowerCase()))]);
      })
      .catch(() => {
        /* keep built-in FAQs */
      });
    return () => {
      alive = false;
    };
  }, []);

  return faqs;
}
