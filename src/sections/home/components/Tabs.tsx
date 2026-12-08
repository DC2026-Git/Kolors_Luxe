import React from "react";
import FAQSection from "./FAQSection";
export default function Tabs({
  categories,
  selectedCategory,
  onSelectCategory,
  faqData,
}) {
  return (
    <div className="faq-layout">
      <div className="faq-tabs" role="tablist" aria-label="FAQ categories">
        {categories.map((category) => (
          <button
            type="button"
            role="tab"
            key={category}
            id={`tab-${category.replace(/\W/g, "")}`}
            aria-controls="faq-panel"
            aria-selected={selectedCategory === category}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div
        id="faq-panel"
        className="faq-panel"
        role="tabpanel"
        aria-labelledby={`tab-${selectedCategory.replace(/\W/g, "")}`}
      >
        <FAQSection faqs={faqData[selectedCategory]} />
      </div>
    </div>
  );
}
