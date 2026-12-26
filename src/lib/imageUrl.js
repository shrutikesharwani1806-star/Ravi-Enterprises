const LOCAL_TO_OPT_MAP = {
  "/shop outside.jpeg": "/shop outer.jpeg",
  "/opt/shop-outside.webp": "/shop outer.jpeg",
  "/shop vertical.jpeg": "/opt/shop-vertical.webp",
  "/shop interior.jpeg": "/opt/shop-interior.webp",
  "/interior.jpeg": "/opt/interior.webp",
  "/lateral interior.jpeg": "/opt/lateral-interior.webp",
  "/ravi (owner 1).jpeg": "/opt/ravi-owner-1.webp",
  "/rocky (owner 2).jpeg": "/opt/rocky-owner-2.webp",
  "/dorset.jpeg": "/opt/dorset.webp",
  "/big handles.jpeg": "/opt/big-handles.webp",
  "/handle.jpeg": "/opt/handle.webp",
  "/handles.jpg.jpeg": "/opt/handles.webp",
  "/different types of handles.jpeg": "/opt/different-types-of-handles.webp",
  "/designer handles.jpeg": "/opt/designer-handles.webp",
  "/bathroom accessories.jpeg": "/opt/bathroom-accessories.webp",
  "/kitchen .jpeg": "/opt/kitchen.webp",
  "/kitchen basin.jpg.jpeg": "/opt/kitchen-basin.webp",
  "/kitchen interior.jpeg": "/opt/kitchen-interior.webp",
  "/kitchen view.jpeg": "/modular kithen image.jpeg",
  "/opt/kitchen-view.webp": "/modular kithen image.jpeg",
  "/generated/home-interior.jpg": "/opt/home-interior.webp",
  "/generated/plywood.jpg": "/opt/plywood.webp",
  "/generated/adhesives-fevicol.jpg": "/opt/adhesives-fevicol.webp",
  "/generated/glass-railing.jpg": "/opt/glass-railing.webp",
  "/generated/louvers-panels.jpg": "/opt/louvers-panels.webp",
  "/generated/acp-board-light.jpg": "/opt/acp-board-light.webp",
  "/generated/wpc-flush-doors.jpg": "/opt/wpc-flush-doors.webp",
  "/generated/laminates.jpg": "/opt/laminates.webp",
  "/generated/glass-work.jpg": "/opt/glass-work.webp",
  "/generated/ravi-logo.jpg": "/logo.svg",
};

/**
 * Resolves static local images to compressed WebP variants in `/opt/`
 * and applies automatic Cloudinary delivery transforms (`f_auto,q_auto`).
 */
export function resolveOptimizedImageSrc(src, maxWidth = 900) {
  if (!src || typeof src !== "string") return "";

  if (LOCAL_TO_OPT_MAP[src]) {
    return LOCAL_TO_OPT_MAP[src];
  }

  if (src.includes("res.cloudinary.com") && src.includes("/image/upload/")) {
    const [prefix, rest] = src.split("/image/upload/");
    if (
      rest &&
      !rest.startsWith("f_auto") &&
      !rest.startsWith("q_auto") &&
      !rest.includes(",f_auto")
    ) {
      return `${prefix}/image/upload/f_auto,q_auto,w_${maxWidth},c_limit/${rest}`;
    }
  }

  return src;
}
