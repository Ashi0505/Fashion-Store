import re

filepath = r"d:\Projects\Fashion-Store\stitch_premium_luxury_fashion_storefront\product.html"
with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

# Replace the grid contents
pattern = r'<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">.*?(?=</div>\s*<!-- Pagination -->)'
replacement = '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter" id="product-grid">'

new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)

# Add scripts before </body>
script_tags = '<script src="utils.js"></script>\n<script src="products.js"></script>\n</body>'
new_content = new_content.replace("</body>", script_tags)

with open(filepath, "w", encoding="utf-8") as f:
    f.write(new_content)
