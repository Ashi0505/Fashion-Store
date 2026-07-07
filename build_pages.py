import os
import re

base_dir = r"d:\Projects\Fashion-Store\stitch_premium_luxury_fashion_storefront"
template_path = os.path.join(base_dir, "product.html")

with open(template_path, "r", encoding="utf-8") as f:
    template = f.read()

# Extract header and footer
# The <main ...> tag
main_start_match = re.search(r'<main[^>]*>', template)
main_end_match = re.search(r'</main>', template)

header_part = template[:main_start_match.end()]
footer_part = template[main_end_match.start():]

# We need to add the cart badge and auth button to the header
header_part = header_part.replace(
    '<button class="text-primary hover:opacity-70 transition-opacity">\n<span class="material-symbols-outlined">shopping_bag</span>\n</button>',
    '<button class="relative text-primary hover:opacity-70 transition-opacity" onclick="window.location.href=\'cart.html\'">\n<span class="material-symbols-outlined">shopping_bag</span>\n<span id="cart-badge" class="absolute -top-1 -right-2 bg-error text-white rounded-full h-4 w-4 text-[10px] flex items-center justify-center hidden">0</span>\n</button>'
)

# And similarly for index.html which has a slightly different header
with open(os.path.join(base_dir, "index.html"), "r", encoding="utf-8") as f:
    index_content = f.read()
    index_content = index_content.replace(
        '<button class="material-symbols-outlined text-primary hover:opacity-60 transition-opacity" data-icon="shopping_bag">shopping_bag</button>',
        '<button class="relative text-primary hover:opacity-60 transition-opacity" onclick="window.location.href=\'cart.html\'">\n<span class="material-symbols-outlined">shopping_bag</span>\n<span id="cart-badge" class="absolute -top-1 -right-2 bg-error text-white rounded-full h-4 w-4 text-[10px] flex items-center justify-center hidden">0</span>\n</button>'
    )
    # Add scripts
    if "utils.js" not in index_content:
        index_content = index_content.replace("</body>", '<script src="utils.js"></script>\n</body>')
    
    with open(os.path.join(base_dir, "index.html"), "w", encoding="utf-8") as out:
        out.write(index_content)

# Update product.html's header as well
with open(template_path, "w", encoding="utf-8") as f:
    f.write(template.replace(
        '<button class="text-primary hover:opacity-70 transition-opacity">\n<span class="material-symbols-outlined">shopping_bag</span>\n</button>',
        '<button class="relative text-primary hover:opacity-70 transition-opacity" onclick="window.location.href=\'cart.html\'">\n<span class="material-symbols-outlined">shopping_bag</span>\n<span id="cart-badge" class="absolute -top-1 -right-2 bg-error text-white rounded-full h-4 w-4 text-[10px] flex items-center justify-center hidden">0</span>\n</button>'
    ))

# 1. Cart Page
cart_html = header_part + """
<section class="max-w-max-width mx-auto px-margin-desktop py-12">
    <h1 class="font-display-lg text-headline-md mb-8">Shopping Cart</h1>
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        <div class="lg:col-span-2 space-y-6" id="cart-items">
            <!-- Dynamic Cart Items -->
        </div>
        <div class="bg-surface-container-low p-6 rounded-lg h-fit">
            <h2 class="font-body-md font-semibold text-lg mb-4">Order Summary</h2>
            <div class="space-y-2 mb-4 text-sm">
                <div class="flex justify-between"><p>Subtotal</p><p id="cart-subtotal">$0.00</p></div>
                <div class="flex justify-between"><p>Tax (5%)</p><p id="cart-tax">$0.00</p></div>
                <div class="flex justify-between font-bold text-base mt-2 pt-2 border-t border-outline-variant"><p>Total</p><p id="cart-total">$0.00</p></div>
            </div>
            <button onclick="window.location.href='checkout.html'" class="w-full bg-primary text-white py-3 rounded hover:bg-surface-tint transition-colors">Proceed to Checkout</button>
        </div>
    </div>
</section>
""" + footer_part.replace('</body>', '<script src="cart.js"></script>\n</body>')
with open(os.path.join(base_dir, "cart.html"), "w", encoding="utf-8") as f:
    f.write(cart_html)

# 2. Checkout Page
checkout_html = header_part + """
<section class="max-w-max-width mx-auto px-margin-desktop py-12">
    <h1 class="font-display-lg text-headline-md mb-8">Checkout</h1>
    <form id="checkout-form" class="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
        <div class="space-y-6">
            <h2 class="font-body-md font-semibold text-lg">Shipping Information</h2>
            <input type="text" id="name" placeholder="Full Name" required class="w-full p-3 border border-outline-variant rounded bg-transparent">
            <input type="text" id="address" placeholder="Address" required class="w-full p-3 border border-outline-variant rounded bg-transparent">
            <div class="grid grid-cols-2 gap-4">
                <input type="text" id="city" placeholder="City" required class="w-full p-3 border border-outline-variant rounded bg-transparent">
                <input type="text" id="zip" placeholder="Zip Code" required class="w-full p-3 border border-outline-variant rounded bg-transparent">
            </div>
        </div>
        <div class="bg-surface-container-low p-6 rounded-lg h-fit">
            <h2 class="font-body-md font-semibold text-lg mb-4">Payment & Confirmation</h2>
            <input type="text" placeholder="Card Number" required class="w-full p-3 border border-outline-variant rounded bg-transparent mb-4">
            <button type="submit" class="w-full bg-primary text-white py-3 rounded hover:bg-surface-tint transition-colors">Place Order</button>
        </div>
    </form>
</section>
""" + footer_part.replace('</body>', '<script src="checkout.js"></script>\n</body>')
with open(os.path.join(base_dir, "checkout.html"), "w", encoding="utf-8") as f:
    f.write(checkout_html)

# 3. Success Page
success_html = header_part + """
<section class="max-w-max-width mx-auto px-margin-desktop py-24 text-center">
    <span class="material-symbols-outlined text-6xl text-secondary mb-6">check_circle</span>
    <h1 class="font-display-lg text-headline-md mb-4">Thank you for your order!</h1>
    <p class="font-body-md text-on-surface-variant mb-8">Your order <strong id="order-id"></strong> has been successfully placed.</p>
    <button onclick="window.location.href='product.html'" class="bg-primary text-white px-8 py-3 rounded hover:bg-surface-tint transition-colors">Continue Shopping</button>
</section>
""" + footer_part.replace('</body>', '<script src="success.js"></script>\n</body>')
with open(os.path.join(base_dir, "success.html"), "w", encoding="utf-8") as f:
    f.write(success_html)

# 4. Product Details Page
details_html = header_part + """
<section class="max-w-max-width mx-auto px-margin-desktop py-12" id="product-detail-container">
    <!-- Details rendered via JS -->
</section>
""" + footer_part.replace('</body>', '<script src="products.js"></script>\n<script>\nconst params = new URLSearchParams(window.location.search);\nconst id = parseInt(params.get("id"));\nconst prod = products.find(p => p.id === id);\nif (prod) {\ndocument.getElementById("product-detail-container").innerHTML = `\n<div class="grid grid-cols-1 md:grid-cols-2 gap-12">\n<div><img src="${prod.image}" class="w-full rounded-lg product-card-shadow"></div>\n<div class="flex flex-col justify-center">\n<h1 class="font-display-lg text-headline-lg uppercase mb-2">${prod.name}</h1>\n<p class="font-label-caps text-on-surface-variant mb-6">${prod.category}</p>\n<p class="font-body-md text-xl font-bold mb-6">$${prod.price}</p>\n<p class="font-body-md text-on-surface-variant mb-8">${prod.description}</p>\n<button onclick="Cart.addItem(products.find(p => p.id === ${prod.id}))" class="bg-primary text-white px-8 py-4 rounded hover:bg-surface-tint transition-colors w-full md:w-auto">Add to Cart</button>\n</div>\n</div>\n`;\n}\n</script>\n</body>')
with open(os.path.join(base_dir, "product-details.html"), "w", encoding="utf-8") as f:
    f.write(details_html)
