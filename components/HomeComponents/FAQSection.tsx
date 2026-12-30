"use client";

import HeadingMark from "@/components/ui/HeadingMark";
import HeadingReveal from "./HeadingReveal";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import {
  ScrollReveal,
  ScrollRevealGroup,
  ScrollRevealItem,
} from "@/components/ui/ScrollReveal";

type FAQ = {
  id: number;
  question: string;
  answer: string;
};

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(2);

  const faqs: FAQ[] = [
    {
      id: 1,
      question: "What Is The Return And Exchange Policy For Your Perfumes?",
      answer:
        "We accept returns within 30 days of purchase. Products must be unused and in original packaging. Please contact our support team to initiate a return.",
    },
    {
      id: 2,
      question: "Are The Perfumes On Your Website Authentic And Genuine?",
      answer:
        "Yes, we take great pride in offering only authentic and genuine perfumes. We source our products directly from reputable manufacturers and authorized distributors. All our fragrances are 100% authentic, and we guarantee their quality. If you ever have concerns, please don't hesitate to contact us, and we'll address them promptly.",
    },
    {
      id: 3,
      question: "Do You Offer International Shipping?",
      answer:
        "Yes, we offer worldwide shipping to most countries. Shipping costs and delivery times vary by location. Check our shipping page for more details.",
    },
    {
      id: 4,
      question: "Are There Any Allergy In The Perfumes You Sell?",
      answer:
        "All our perfumes list their ingredients. We recommend checking the ingredient list before purchasing if you have specific allergies. Contact us for detailed information about any fragrance.",
    },
    {
      id: 5,
      question: "Do You Offer Sample Sizes Or Testers?",
      answer:
        "Yes, we offer sample sizes for most of our fragrances. This allows you to try before committing to a full-size bottle. Check product pages for sample availability.",
    },
    {
      id: 6,
      question: "Do You Offer Gift Wrapping And Personalised Notes For Gift Orders?",
      answer:
        "Yes, we provide complimentary gift wrapping and personalized note cards for all gift orders. Simply select the gift option at checkout and add your custom message.",
    },
  ];

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="questions" className="bg-[#8A9F6A] py-10 md:py-16 px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Content */}
          <ScrollReveal>
            <p className="eyebrow">CUSTOMER CARE</p>
            <h2>
              <HeadingMark name="question" position="start" />
              <HeadingReveal><span>Frequently asked</span><br /><em>questions</em></HeadingReveal>
            </h2>
            <Link href="/contact-us">Contact Olour</Link>
          </ScrollReveal>

          {/* Right Side - FAQ Accordion */}
          <ScrollRevealGroup className="space-y-4">
            {faqs.map((faq) => (
              <ScrollRevealItem
                key={faq.id}
                className="border-b border-white/20 pb-4"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <span className="text-base font-medium text-white pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`flex-shrink-0 w-5 h-5 text-white transition-transform duration-300 ${
                      openId === faq.id ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openId === faq.id ? "max-h-96 mt-4" : "max-h-0"
                  }`}
                >
                  <p className="text-sm leading-relaxed text-white/90">
                    {faq.answer}
                  </p>
                </div>
              </ScrollRevealItem>
            ))}
          </ScrollRevealGroup>
        </div>
      </div>
    </section>
  );
}
