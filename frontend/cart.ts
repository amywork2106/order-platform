export type CartLine = { price: number; quantity: number };

export async function renderCart(lines: CartLine[]) {
  const response = await fetch("/api/cart/quote", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ lines }),
  });
  return response.json();
}
