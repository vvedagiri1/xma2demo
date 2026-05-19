/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-article
 * Base block: columns
 * Source selector: main > section:nth-of-type(1)
 * Generated: 2026-05-19
 *
 * Extracts a two-column article intro layout:
 * - Left column: cover image
 * - Right column: heading, author byline, date/read time
 */
export default function parse(element, { document }) {
  // Left column: cover image
  const image = element.querySelector('img.cover-image, img[class*="cover"], .grid-layout > div:first-child img');

  // Right column content
  const heading = element.querySelector('h2.h2-heading, h2, h1, h3');

  // Author byline - extract the container with "By" + author name
  const bylineContainer = element.querySelector('.flex-horizontal.flex-gap-xxs');

  // Date and read time - second flex-horizontal container
  const dateContainers = element.querySelectorAll('.flex-horizontal.flex-gap-xxs');
  const dateContainer = dateContainers.length > 1 ? dateContainers[1] : null;

  // Build left cell (image column)
  const leftCell = [];
  if (image) {
    leftCell.push(image);
  }

  // Build right cell (text content column)
  const rightCell = [];
  if (heading) {
    rightCell.push(heading);
  }
  if (bylineContainer) {
    rightCell.push(bylineContainer);
  }
  if (dateContainer) {
    rightCell.push(dateContainer);
  }

  // Single row with two columns
  const cells = [
    [leftCell, rightCell],
  ];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-article', cells });
  element.replaceWith(block);
}
