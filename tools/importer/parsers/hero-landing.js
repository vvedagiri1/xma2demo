/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-landing
 * Base block: hero
 * Source selector: header.section.secondary-section
 * Structure: Landing page hero with heading, subheading, two CTA buttons, and a vertical grid of three images
 * Generated: 2026-05-19
 */
export default function parse(element, { document }) {
  // Extract heading (h1 with class h1-heading, fallback to any h1/h2)
  const heading = element.querySelector('h1.h1-heading, h1, h2');

  // Extract subheading paragraph
  const description = element.querySelector('p.subheading, p');

  // Extract CTA buttons from button-group
  const ctaLinks = Array.from(
    element.querySelectorAll('.button-group a.button, .button-group a')
  );

  // Extract cover images from the image grid
  const images = Array.from(
    element.querySelectorAll('img.cover-image, .grid-layout .grid-layout img, .grid-gap-xs img')
  );

  // Build cells to match hero block structure:
  // Row 1: Images (the visual content)
  // Row 2: Text content (heading, subheading, CTAs)
  const cells = [];

  // Row 1: Images - combine all images into one cell
  if (images.length > 0) {
    cells.push([images]);
  }

  // Row 2: Text content - heading, description, and CTA buttons in a single cell
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  if (ctaLinks.length > 0) contentCell.push(...ctaLinks);
  if (contentCell.length > 0) cells.push([[...contentCell]]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-landing', cells });
  element.replaceWith(block);
}
