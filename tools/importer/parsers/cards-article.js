/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-article variant.
 * Base block: cards
 * Source: https://wknd-trendsetters.site
 * Generated: 2026-05-19
 *
 * Extracts article cards from a grid layout. Each card contains:
 * - An image (cover image)
 * - A category tag, date, and heading title
 * - The entire card is a link to an article
 *
 * Target structure (per library example):
 * | Cards (cards-article) |
 * | image | text content (link wrapping category + date + title) |
 */
export default function parse(element, { document }) {
  // Select all article card links within the grid
  const cards = element.querySelectorAll(':scope > a.article-card, :scope > a.card-link, :scope > a[class*="card"]');

  const cells = [];

  cards.forEach((card) => {
    // Column 1: Image
    const img = card.querySelector('.article-card-image img, img.cover-image, img');

    // Column 2: Text content wrapped in a link
    const contentCell = [];

    // Create a link element that wraps the text content
    const link = document.createElement('a');
    link.href = card.href || card.getAttribute('href');

    // Extract category tag
    const tag = card.querySelector('.article-card-meta .tag, .tag, span[class*="tag"]');
    if (tag) {
      const tagEl = document.createElement('p');
      tagEl.textContent = tag.textContent.trim();
      link.append(tagEl);
    }

    // Extract date
    const date = card.querySelector('.article-card-meta .paragraph-sm, .article-card-meta span:not(.tag), span[class*="text-secondary"]');
    if (date) {
      const dateEl = document.createElement('p');
      dateEl.textContent = date.textContent.trim();
      link.append(dateEl);
    }

    // Extract heading/title
    const heading = card.querySelector('h3, h4, h2, .h4-heading, [class*="heading"]');
    if (heading) {
      const headingEl = document.createElement('strong');
      headingEl.textContent = heading.textContent.trim();
      link.append(headingEl);
    }

    contentCell.push(link);

    // Build row: [image, text content]
    if (img) {
      cells.push([img, contentCell]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article', cells });
  element.replaceWith(block);
}
