export const GET_DROP_01_PRODUCTS_QUERY = `
  query GetDrop01Products($first: Int = 50, $after: String) {
    products(first: $first, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        node {
          id
          handle
          title
          createdAt
          productType
          category {
            id
            name
          }
          tags
          description
          collections(first: 10) {
            edges {
              node {
                handle
                title
              }
            }
          }
          options {
            name
            optionValues {
              name
              swatch {
                color
                image {
                  previewImage {
                    url
                  }
                }
              }
            }
          }
          images(first: 20) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 50) {
            edges {
              node {
                id
                title
                availableForSale
                image {
                  url
                  altText
                }
                selectedOptions {
                  name
                  value
                }
                price {
                  amount
                  currencyCode
                }
              }
            }
          }
          stageBgHex: metafield(namespace: "custom", key: "stage_bg_hex") {
            value
          }
          accentBarHex: metafield(namespace: "custom", key: "accent_bar_hex") {
            value
          }
          watermarkLabel: metafield(namespace: "custom", key: "watermark_label") {
            value
          }
          gsmSpec: metafield(namespace: "custom", key: "gsm_spec") {
            value
          }
          designGroup: metafield(namespace: "custom", key: "design_group") {
            value
          }
          colorPattern: metafield(namespace: "shopify", key: "color-pattern") {
            references(first: 5) {
              edges {
                node {
                  ... on Metaobject {
                    fields {
                      key
                      value
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const CART_CREATE_MUTATION = `
  mutation CartCreate($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart {
        id
        checkoutUrl
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export const GET_SHOP_POLICIES_QUERY = `
  query GetShopPolicies {
    shop {
      name
      privacyPolicy {
        title
        body
        handle
        url
      }
      termsOfService {
        title
        body
        handle
        url
      }
      refundPolicy {
        title
        body
        handle
        url
      }
      shippingPolicy {
        title
        body
        handle
        url
      }
    }
  }
`;
