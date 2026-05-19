/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-gallery
 * Base block: cards
 * Source: https://wknd-trendsetters.site
 * Selector: section.secondary-section .grid-layout.desktop-4-column.tablet-2-column-1.mobile-portrait-1-column.grid-gap-sm
 * Generated: 2026-05-19
 *
 * Image-only gallery grid. Each card contains a single image (no text content).
 * Source structure: div.grid-layout > div.utility-aspect-1x1 > img.cover-image
 */
export default function parse(element, { document }) {
  // Extract all image card containers
  const cardItems = element.querySelectorAll(':scope > div.utility-aspect-1x1, :scope > div[class*="aspect"]');

  const cells = [];

  cardItems.forEach((item) => {
    // Each card is image-only; extract the image element
    const img = item.querySelector('img.cover-image, img');
    if (img) {
      cells.push([img]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-gallery', cells });
  element.replaceWith(block);
}
