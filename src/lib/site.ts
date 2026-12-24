export const SITE_NAME = "Original Being";
export const SITE_URL = (process.env.SITE_URL || "https://www.getoriginalbeing.com").replace(/\/+$/, "");
/** Set SITE_INDEXABLE=false to hide a staging copy from search engines */
export const SITE_INDEXABLE = process.env.SITE_INDEXABLE !== "false";
export const SITE_DESCRIPTION =
  "Original Being: heavyweight hoodies, sweatshirts and original designs, designed in-house. Shop online with delivery across India.";
export const SITE_EMAIL = "getoriginalbeing@gmail.com";
