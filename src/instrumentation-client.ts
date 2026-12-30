// Dev only: ad-blocker extensions (e.g. Urban VPN) tag elements before hydration and trigger false mismatch errors.
if (process.env.NODE_ENV === "development") {
  const attrs = ["bis_skin_checked", "bis_sponsor_checked", "bis_register"];
  const selector = attrs.map((attr) => `[${attr}]`).join(",");
  const strip = (el: Element) => attrs.forEach((attr) => el.removeAttribute(attr));

  document.querySelectorAll(selector).forEach(strip);

  const observer = new MutationObserver((records) => {
    for (const { target, addedNodes } of records) {
      if (target instanceof Element) strip(target);
      addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        strip(node);
        node.querySelectorAll(selector).forEach(strip);
      });
    }
  });
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: attrs,
  });

  window.addEventListener("load", () => setTimeout(() => observer.disconnect(), 5000));
}
