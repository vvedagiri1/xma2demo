/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-faq
 * Base block: accordion
 * Source selector: .faq-list
 * Generated: 2026-05-19
 *
 * Extracts FAQ items from details/summary elements.
 * Each row: column 1 = question text, column 2 = answer content.
 */
export default function parse(element, { document }) {
  // Select all FAQ items (details elements with expandable content)
  const faqItems = element.querySelectorAll('details.faq-item, details');

  const cells = [];

  faqItems.forEach((item) => {
    // Extract question text from summary > span, fallback to summary text content
    const summaryEl = item.querySelector('summary');
    const questionSpan = item.querySelector('summary span');
    const questionText = questionSpan
      ? questionSpan.textContent.trim()
      : (summaryEl ? summaryEl.textContent.trim() : '');

    // Extract answer content from .faq-answer, fallback to any div or content after summary
    const answerDiv = item.querySelector('.faq-answer, div:not(summary)');
    const answerContent = [];

    if (answerDiv) {
      // Preserve semantic HTML elements within the answer
      const answerElements = answerDiv.querySelectorAll('p, ul, ol, h2, h3, h4, h5, h6, a, blockquote');
      if (answerElements.length > 0) {
        answerElements.forEach((el) => answerContent.push(el));
      } else {
        // Fallback: use the div itself if no semantic children found
        answerContent.push(answerDiv);
      }
    }

    // Only add row if we have both question and answer
    if (questionText && answerContent.length > 0) {
      // Column 1: question as plain text paragraph
      const questionP = document.createElement('p');
      questionP.textContent = questionText;
      // Column 2: answer content (array of elements)
      cells.push([questionP, answerContent]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
