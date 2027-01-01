const WHATSAPP = "+917905300703"; // put your number here
const photos = ["ebNa1XKQX_8", "4dnwmUzfqRY", "sxIFxfnXVLM", "heATukTJxtM", "loItVLmJomk"];
const products = [
  ["Full Grain Belt", 2499, "The natural hide surface; ages beautifully."],
  ["Top Grain Belt", 1899, "Smooth, refined and easy to care for."],
  ["Pinhole Belt", 1599, "Classic perforated detailing."],
  ["Lackerbuff Belt", 1799, "Polished finish with a formal shine."],
  ["Pull-Up Belt", 2199, "Colour shifts where the leather flexes."],
  ["Oil Pull-Up Belt", 2399, "Oiled, rich and supple."],
  ["Crunch Belt", 1699, "Textured, crinkled character."],
  ["Antique Belt", 1999, "Vintage two-tone finish."],
  ["Hand Padded Belt", 2299, "Raised, hand-finished profile."],
  ["Nappa Belt", 2599, "Soft, fine-textured dress belt."],
  ["Vegetable Tanned Belt", 2799, "Plant-tanned, develops a warm patina."],
  ["Reversible Belt", 2099, "Black and brown in one."],
  ["Braided Belt", 1499, "Woven for flexible sizing."]
];
const $ = id => document.getElementById(id);
const rupee = n => "₹" + n.toLocaleString("en-IN");
const url = id => `https://unsplash.com/photos/${id}/download?force=true&w=900`;

$("grid").innerHTML = products.map(([n, p, d], i) => `<article class="card">
<div class="ph" data-photo="${photos[i % photos.length]}" data-alt="${n}"></div>
<h3>${n}</h3><p>${d}</p><p class="price">${rupee(p)}</p>
<div class="row"><select aria-label="Size for ${n}">${[30, 32, 34, 36, 38, 40, 42, 44].map(s => `<option>${s}"</option>`).join("")}</select><button data-i="${i}">Add to cart</button></div></article>`).join("");

document.querySelectorAll("[data-photo]").forEach(el => {
  const img = new Image();
  img.alt = el.dataset.alt; img.loading = "lazy";
  img.onerror = () => img.remove();
  img.src = url(el.dataset.photo);
  el.append(img);
});

let cart = [];
function draw() {
  $("count").textContent = cart.length;
  $("items").innerHTML = cart.map((c, i) => `<li><span>${c.n}, ${c.s}</span><span>${rupee(c.p)} <button data-x="${i}" aria-label="Remove">×</button></span></li>`).join("") || "<li>Your cart is empty. Add a belt to begin.</li>";
  $("total").textContent = "Total: " + rupee(cart.reduce((t, c) => t + c.p, 0));
}
$("grid").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  const [n, p] = products[b.dataset.i];
  cart.push({ n, p, s: b.previousElementSibling.value }); draw();
  b.textContent = "Added"; setTimeout(() => b.textContent = "Add to cart", 1200);
};
$("items").onclick = e => { if (e.target.dataset.x) { cart.splice(e.target.dataset.x, 1); draw(); } };
$("open").onclick = () => $("cart").showModal();
$("close").onclick = () => $("cart").close();
$("order").onclick = () => {
  if (!cart.length) return;
  const text = "Ocean Leather order:\n" + cart.map(c => `${c.n}, size ${c.s}, ${rupee(c.p)}`).join("\n") + "\n" + $("total").textContent;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`);
};
draw();
