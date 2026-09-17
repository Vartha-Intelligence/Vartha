import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Do I need to install anything?",
    a: "No. It's a web link you save to your home screen. Works on iPhone, Android and desktop.",
  },
  {
    q: "What if I don't use Stripe or HubSpot?",
    a: "We work with what you have. If your numbers live in a spreadsheet, we can start there.",
  },
  {
    q: "Who can see my numbers?",
    a: "You, and anyone you share the link with. The data sits in your own Google Sheet.",
  },
  {
    q: "How long does setup take?",
    a: "Usually about a week from our first call.",
  },
];

export function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 md:px-8 md:py-32">
      <h2 className="font-display text-3xl text-cream md:text-4xl">Questions</h2>
      <Accordion type="single" collapsible className="mt-8">
        {FAQS.map((f) => (
          <AccordionItem key={f.q} value={f.q}>
            <AccordionTrigger>{f.q}</AccordionTrigger>
            <AccordionContent>{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
