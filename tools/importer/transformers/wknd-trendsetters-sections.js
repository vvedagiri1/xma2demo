/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters sections.
 * Inserts section breaks (<hr>) and Section Metadata blocks based on template sections.
 * All selectors verified against migration-work/cleaned.html.
 * Runs in afterTransform only, uses payload.template.sections.
 *
 * DOM structure of main (from cleaned.html):
 *   <header class="section secondary-section"> → section-1 (hero with h1)
 *   <section class="section"> → section-2 (article intro)
 *   <section class="section secondary-section"> → section-3 (image gallery)
 *   <section class="section"> → section-4 (testimonials/tabs)
 *   <section class="section secondary-section"> → section-5 (latest articles)
 *   <section class="section"> → section-6 (FAQ)
 *   <section class="section inverse-section"> → section-7 (CTA banner)
 *
 * On the live page, main has 6 direct children. The 7th section may be outside
 * main as a sibling or nested differently. We handle both cases by trying to
 * locate missing sections and appending them to main.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const sections = payload && payload.template && payload.template.sections;
    if (!sections || sections.length < 2) return;

    const document = element.ownerDocument;

    // Get all direct children of main element
    let directChildren = Array.from(element.children);

    // If we have fewer direct children than template sections, look for elements
    // that might be outside main (before or after) and bring them in
    if (directChildren.length < sections.length) {
      // Try to find elements outside main using section selectors
      // Check the last section's selector (inverse-section / CTA) which may be after main
      const lastSection = sections[sections.length - 1];
      let lastEl = document.querySelector(lastSection.selector);
      if (lastEl && !element.contains(lastEl)) {
        element.appendChild(lastEl);
      }

      // Check the first section's selector (header) which may be before main
      const firstSection = sections[0];
      let firstEl = document.querySelector(firstSection.selector);
      if (firstEl && !element.contains(firstEl)) {
        element.prepend(firstEl);
      }

      // Refresh children list after modifications
      directChildren = Array.from(element.children);
    }

    // If still fewer children than sections, try alternative: look for sibling elements
    if (directChildren.length < sections.length) {
      // Check for any element with inverse-section class in the document
      const inverseEl = document.querySelector('.inverse-section');
      if (inverseEl && !element.contains(inverseEl)) {
        element.appendChild(inverseEl);
        directChildren = Array.from(element.children);
      }
    }

    // Map sections to direct children positionally (1:1)
    // If we still have fewer children, map what we can from the start
    const sectionCount = Math.min(sections.length, directChildren.length);

    // Process in reverse order to avoid shifting DOM indices when inserting elements
    for (let i = sectionCount - 1; i >= 0; i--) {
      const section = sections[i];
      const sectionEl = directChildren[i];
      if (!sectionEl) continue;

      // Add Section Metadata block after the section element if it has a style
      if (section.style) {
        const sectionMetadataBlock = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.after(sectionMetadataBlock);
      }

      // Insert <hr> before the section element (except for the first section)
      if (i > 0) {
        const hr = document.createElement('hr');
        sectionEl.before(hr);
      }
    }
  }
}
