/* eslint-disable */
/* global WebImporter */

/**
 * Parser for tabs-testimonial
 * Base block: tabs
 * Source: https://wknd-trendsetters.site
 * Selector: .tabs-wrapper
 * Generated: 2026-05-19
 *
 * Tabbed testimonial section with 4 panels. Each panel has a large image
 * and person details (name, role, quote). Tab navigation shows avatars with names/roles.
 * Output: Tabs block with one row per tab (label in col1, content in col2).
 */
export default function parse(element, { document }) {
  // Extract tab panes (content panels)
  const tabPanes = element.querySelectorAll('.tab-pane');

  // Extract tab menu buttons for labels
  const tabButtons = element.querySelectorAll('.tab-menu-link');

  const cells = [];

  tabPanes.forEach((pane, index) => {
    // Column 1: Tab label - avatar image + name + role from tab button
    const labelCell = [];
    const button = tabButtons[index];

    if (button) {
      // Get the avatar image
      const avatarImg = button.querySelector('.avatar img');
      if (avatarImg) {
        labelCell.push(avatarImg);
      }

      // Get the name (first .paragraph-sm with strong)
      const nameDiv = button.querySelector('.paragraph-sm strong');
      if (nameDiv) {
        const nameP = document.createElement('p');
        const strong = document.createElement('strong');
        strong.textContent = nameDiv.textContent.trim();
        nameP.appendChild(strong);
        labelCell.push(nameP);
      }

      // Get the role (second .paragraph-sm without strong)
      const paragraphs = button.querySelectorAll('.paragraph-sm');
      if (paragraphs.length > 1) {
        const roleP = document.createElement('p');
        roleP.textContent = paragraphs[1].textContent.trim();
        labelCell.push(roleP);
      }
    }

    // Column 2: Tab content - large image + name + role + quote
    const contentCell = [];

    // Large person image (first img in the first grid child)
    const mainImage = pane.querySelector('.grid-layout > div:first-child img');
    if (mainImage) {
      contentCell.push(mainImage);
    }

    // Person details container (second grid child)
    const detailsContainer = pane.querySelector('.grid-layout > div:nth-child(2)');
    if (detailsContainer) {
      // Name
      const nameStrong = detailsContainer.querySelector('strong');
      if (nameStrong) {
        const nameP = document.createElement('p');
        const strong = document.createElement('strong');
        strong.textContent = nameStrong.textContent.trim();
        nameP.appendChild(strong);
        contentCell.push(nameP);
      }

      // Role - the div sibling after the name container
      const nameWrapper = detailsContainer.querySelector('.paragraph-xl.utility-margin-bottom-0');
      if (nameWrapper && nameWrapper.parentElement) {
        const roleDiv = nameWrapper.parentElement.querySelector('div:not(.paragraph-xl)');
        if (roleDiv && roleDiv !== nameWrapper) {
          const roleP = document.createElement('p');
          roleP.textContent = roleDiv.textContent.trim();
          contentCell.push(roleP);
        }
      }

      // Quote
      const quoteEl = detailsContainer.querySelector('p.paragraph-xl');
      if (quoteEl) {
        contentCell.push(quoteEl);
      }
    }

    // Add row: [label, content]
    if (contentCell.length > 0) {
      cells.push([labelCell.length > 0 ? labelCell : [''], contentCell]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-testimonial', cells });
  element.replaceWith(block);
}
