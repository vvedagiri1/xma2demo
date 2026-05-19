/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-landing.js
  function parse(element, { document }) {
    const heading = element.querySelector("h1.h1-heading, h1, h2");
    const description = element.querySelector("p.subheading, p");
    const ctaLinks = Array.from(
      element.querySelectorAll(".button-group a.button, .button-group a")
    );
    const images = Array.from(
      element.querySelectorAll("img.cover-image, .grid-layout .grid-layout img, .grid-gap-xs img")
    );
    const cells = [];
    if (images.length > 0) {
      cells.push([images]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    if (ctaLinks.length > 0) contentCell.push(...ctaLinks);
    if (contentCell.length > 0) cells.push([[...contentCell]]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-landing", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-article.js
  function parse2(element, { document }) {
    const image = element.querySelector('img.cover-image, img[class*="cover"], .grid-layout > div:first-child img');
    const heading = element.querySelector("h2.h2-heading, h2, h1, h3");
    const bylineContainer = element.querySelector(".flex-horizontal.flex-gap-xxs");
    const dateContainers = element.querySelectorAll(".flex-horizontal.flex-gap-xxs");
    const dateContainer = dateContainers.length > 1 ? dateContainers[1] : null;
    const leftCell = [];
    if (image) {
      leftCell.push(image);
    }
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
    const cells = [
      [leftCell, rightCell]
    ];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-gallery.js
  function parse3(element, { document }) {
    const cardItems = element.querySelectorAll(':scope > div.utility-aspect-1x1, :scope > div[class*="aspect"]');
    const cells = [];
    cardItems.forEach((item) => {
      const img = item.querySelector("img.cover-image, img");
      if (img) {
        cells.push([img]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-gallery", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-testimonial.js
  function parse4(element, { document }) {
    const tabPanes = element.querySelectorAll(".tab-pane");
    const tabButtons = element.querySelectorAll(".tab-menu-link");
    const cells = [];
    tabPanes.forEach((pane, index) => {
      const labelCell = [];
      const button = tabButtons[index];
      if (button) {
        const avatarImg = button.querySelector(".avatar img");
        if (avatarImg) {
          labelCell.push(avatarImg);
        }
        const nameDiv = button.querySelector(".paragraph-sm strong");
        if (nameDiv) {
          const nameP = document.createElement("p");
          const strong = document.createElement("strong");
          strong.textContent = nameDiv.textContent.trim();
          nameP.appendChild(strong);
          labelCell.push(nameP);
        }
        const paragraphs = button.querySelectorAll(".paragraph-sm");
        if (paragraphs.length > 1) {
          const roleP = document.createElement("p");
          roleP.textContent = paragraphs[1].textContent.trim();
          labelCell.push(roleP);
        }
      }
      const contentCell = [];
      const mainImage = pane.querySelector(".grid-layout > div:first-child img");
      if (mainImage) {
        contentCell.push(mainImage);
      }
      const detailsContainer = pane.querySelector(".grid-layout > div:nth-child(2)");
      if (detailsContainer) {
        const nameStrong = detailsContainer.querySelector("strong");
        if (nameStrong) {
          const nameP = document.createElement("p");
          const strong = document.createElement("strong");
          strong.textContent = nameStrong.textContent.trim();
          nameP.appendChild(strong);
          contentCell.push(nameP);
        }
        const nameWrapper = detailsContainer.querySelector(".paragraph-xl.utility-margin-bottom-0");
        if (nameWrapper && nameWrapper.parentElement) {
          const roleDiv = nameWrapper.parentElement.querySelector("div:not(.paragraph-xl)");
          if (roleDiv && roleDiv !== nameWrapper) {
            const roleP = document.createElement("p");
            roleP.textContent = roleDiv.textContent.trim();
            contentCell.push(roleP);
          }
        }
        const quoteEl = detailsContainer.querySelector("p.paragraph-xl");
        if (quoteEl) {
          contentCell.push(quoteEl);
        }
      }
      if (contentCell.length > 0) {
        cells.push([labelCell.length > 0 ? labelCell : [""], contentCell]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "tabs-testimonial", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-article.js
  function parse5(element, { document }) {
    const cards = element.querySelectorAll(':scope > a.article-card, :scope > a.card-link, :scope > a[class*="card"]');
    const cells = [];
    cards.forEach((card) => {
      const img = card.querySelector(".article-card-image img, img.cover-image, img");
      const contentCell = [];
      const link = document.createElement("a");
      link.href = card.href || card.getAttribute("href");
      const tag = card.querySelector('.article-card-meta .tag, .tag, span[class*="tag"]');
      if (tag) {
        const tagEl = document.createElement("p");
        tagEl.textContent = tag.textContent.trim();
        link.append(tagEl);
      }
      const date = card.querySelector('.article-card-meta .paragraph-sm, .article-card-meta span:not(.tag), span[class*="text-secondary"]');
      if (date) {
        const dateEl = document.createElement("p");
        dateEl.textContent = date.textContent.trim();
        link.append(dateEl);
      }
      const heading = card.querySelector('h3, h4, h2, .h4-heading, [class*="heading"]');
      if (heading) {
        const headingEl = document.createElement("strong");
        headingEl.textContent = heading.textContent.trim();
        link.append(headingEl);
      }
      contentCell.push(link);
      if (img) {
        cells.push([img, contentCell]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse6(element, { document }) {
    const faqItems = element.querySelectorAll("details.faq-item, details");
    const cells = [];
    faqItems.forEach((item) => {
      const summaryEl = item.querySelector("summary");
      const questionSpan = item.querySelector("summary span");
      const questionText = questionSpan ? questionSpan.textContent.trim() : summaryEl ? summaryEl.textContent.trim() : "";
      const answerDiv = item.querySelector(".faq-answer, div:not(summary)");
      const answerContent = [];
      if (answerDiv) {
        const answerElements = answerDiv.querySelectorAll("p, ul, ol, h2, h3, h4, h5, h6, a, blockquote");
        if (answerElements.length > 0) {
          answerElements.forEach((el) => answerContent.push(el));
        } else {
          answerContent.push(answerDiv);
        }
      }
      if (questionText && answerContent.length > 0) {
        const questionP = document.createElement("p");
        questionP.textContent = questionText;
        cells.push([questionP, answerContent]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-banner.js
  function parse7(element, { document }) {
    const bgImage = element.querySelector('img.cover-image, img.utility-overlay, img[class*="cover"]');
    const heading = element.querySelector('h2.h1-heading, h2, h1, [class*="heading"]');
    const description = element.querySelector('p.subheading, p[class*="subheading"], .card-body p');
    const ctaButtons = Array.from(element.querySelectorAll(".button-group a, a.button, a.inverse-button"));
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    if (ctaButtons.length > 0) contentCell.push(...ctaButtons);
    cells.push([contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-trendsetters-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [".skip-link"]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [".navbar"]);
      WebImporter.DOMUtils.remove(element, ["footer.footer"]);
      WebImporter.DOMUtils.remove(element, [".breadcrumbs"]);
    }
  }

  // tools/importer/transformers/wknd-trendsetters-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const sections = payload && payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const document = element.ownerDocument;
      let directChildren = Array.from(element.children);
      if (directChildren.length < sections.length) {
        const lastSection = sections[sections.length - 1];
        let lastEl = document.querySelector(lastSection.selector);
        if (lastEl && !element.contains(lastEl)) {
          element.appendChild(lastEl);
        }
        const firstSection = sections[0];
        let firstEl = document.querySelector(firstSection.selector);
        if (firstEl && !element.contains(firstEl)) {
          element.prepend(firstEl);
        }
        directChildren = Array.from(element.children);
      }
      if (directChildren.length < sections.length) {
        const inverseEl = document.querySelector(".inverse-section");
        if (inverseEl && !element.contains(inverseEl)) {
          element.appendChild(inverseEl);
          directChildren = Array.from(element.children);
        }
      }
      const sectionCount = Math.min(sections.length, directChildren.length);
      for (let i = sectionCount - 1; i >= 0; i--) {
        const section = sections[i];
        const sectionEl = directChildren[i];
        if (!sectionEl) continue;
        if (section.style) {
          const sectionMetadataBlock = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(sectionMetadataBlock);
        }
        if (i > 0) {
          const hr = document.createElement("hr");
          sectionEl.before(hr);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-landing": parse,
    "columns-article": parse2,
    "cards-gallery": parse3,
    "tabs-testimonial": parse4,
    "cards-article": parse5,
    "accordion-faq": parse6,
    "hero-banner": parse7
  };
  var transformers = [
    transform,
    transform2
  ];
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Homepage template with hero, featured content, and promotional sections",
    urls: ["https://wknd-trendsetters.site"],
    blocks: [
      {
        name: "hero-landing",
        instances: ["header.section.secondary-section"]
      },
      {
        name: "columns-article",
        instances: ["main > section:nth-of-type(1)"]
      },
      {
        name: "cards-gallery",
        instances: ["section.secondary-section .grid-layout.desktop-4-column.tablet-2-column-1.mobile-portrait-1-column.grid-gap-sm"]
      },
      {
        name: "tabs-testimonial",
        instances: [".tabs-wrapper"]
      },
      {
        name: "cards-article",
        instances: ["section.secondary-section .grid-layout.desktop-4-column.tablet-2-column-1.mobile-portrait-1-column.grid-gap-md"]
      },
      {
        name: "accordion-faq",
        instances: [".faq-list"]
      },
      {
        name: "hero-banner",
        instances: ["section.inverse-section"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero Section",
        selector: "header.section.secondary-section",
        style: "secondary",
        blocks: ["hero-landing"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Article Intro",
        selector: "main > section:nth-of-type(1)",
        style: null,
        blocks: ["columns-article"],
        defaultContent: []
      },
      {
        id: "section-3",
        name: "Image Gallery",
        selector: "main > section.secondary-section:nth-of-type(1)",
        style: "secondary",
        blocks: ["cards-gallery"],
        defaultContent: [".utility-text-align-center h2", ".utility-text-align-center .paragraph-lg"]
      },
      {
        id: "section-4",
        name: "Testimonials",
        selector: "main > section:nth-of-type(3)",
        style: null,
        blocks: ["tabs-testimonial"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Latest Articles",
        selector: "main > section.secondary-section:nth-of-type(2)",
        style: "secondary",
        blocks: ["cards-article"],
        defaultContent: [".utility-text-align-center h2", ".utility-text-align-center .paragraph-lg"]
      },
      {
        id: "section-6",
        name: "FAQ",
        selector: "main > section:nth-of-type(5)",
        style: null,
        blocks: ["accordion-faq"],
        defaultContent: [".grid-layout > div:first-child h2", ".grid-layout > div:first-child .subheading"]
      },
      {
        id: "section-7",
        name: "CTA Banner",
        selector: "section.inverse-section",
        style: "dark",
        blocks: ["hero-banner"],
        defaultContent: []
      }
    ]
  };
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element
          });
        });
      });
    });
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, html, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "") || "/index"
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
