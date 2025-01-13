#!/bin/bash

curl -X POST 'https://flow-extensions--development.gadget.app/api/action-preview' \
-H 'Content-Type: application/json' \
-d '{
  "settings": {
    "customer_reference": "gid://shopify/Customer/12345",
    "checkout_links_template": "https://shop.myshopify.com/cart/{{cart_token}}"
  }
}'
