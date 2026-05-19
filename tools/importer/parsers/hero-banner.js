/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-banner
 * Base block: hero
 * Source: https://wknd-trendsetters.site
 * Selector: section.inverse-section
 * Generated: 2026-05-19
 *
 * Full-width dark CTA banner with background image, dark overlay,
 * large heading, descriptive paragraph, and CTA button.
 * Row 1: background image
 * Row 2: heading + paragraph + CTA button(s)
 */
export default function parse(element, { document }) {
  // Extract background image
  // Source: img.cover-image inside .utility-position-relative container
  const bgImage = element.querySelector('img.cover-image, img.utility-overlay, img[class*="cover"]');

  // Extract heading
  // Source: h2.h1-heading inside .card-body
  const heading = element.querySelector('h2.h1-heading, h2, h1, [class*="heading"]');

  // Extract description paragraph
  // Source: p.subheading inside .card-body
  const description = element.querySelector('p.subheading, p[class*="subheading"], .card-body p');

  // Extract CTA button(s)
  // Source: a.button.inverse-button inside .button-group
  const ctaButtons = Array.from(element.querySelectorAll('.button-group a, a.button, a.inverse-button'));

  // Build cells array matching block library structure:
  // Row 1: background image
  // Row 2: text content (heading + paragraph + CTAs)
  const cells = [];

  // Row 1: Background image
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 2: Single cell with heading, description, and CTA(s)
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  if (ctaButtons.length > 0) contentCell.push(...ctaButtons);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
