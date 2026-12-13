export const GET_DROP_01_PRODUCTS_QUERY = `
  query GetDrop01Products($first: Int = 50) {
    products(first: $first) {
      edges {
        node {
          id
          handle
          title
          productType
          tags
          description
          images(first: 20) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 25) {
            edges {
              node {
                id
                title
                availableForSale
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
