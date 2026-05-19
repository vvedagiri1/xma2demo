/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters cleanup.
 * Removes non-authorable site chrome and elements from the DOM.
 * All selectors verified against migration-work/cleaned.html.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove skip link (non-authorable accessibility element)
    // Found in DOM: <a href="#main-content" class="skip-link">Skip to main content</a>
    WebImporter.DOMUtils.remove(element, ['.skip-link']);
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove navigation bar (non-authorable site chrome)
    // Found in DOM: <div class="navbar">
    WebImporter.DOMUtils.remove(element, ['.navbar']);

    // Remove footer (non-authorable site chrome)
    // Found in DOM: <footer class="footer inverse-footer">
    WebImporter.DOMUtils.remove(element, ['footer.footer']);

    // Remove breadcrumbs (generated navigation, not authored content)
    // Found in DOM: <div class="breadcrumbs">
    WebImporter.DOMUtils.remove(element, ['.breadcrumbs']);
  }
}
