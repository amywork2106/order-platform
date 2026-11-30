# Parcel & Pine Order Platform (PEACH demo fixture)

A synthetic order-fulfilment repository with a small storefront UI. The UI is an interactive browser-only demo: it uses sample products, creates no real orders, and contacts no payment or shipping provider. The Python files are architecture-analysis fixtures for PEACH, not a deployed backend.

## Run the demo storefront

From this folder, serve the UI files locally:

```powershell
cd frontend
python -m http.server 8000 --bind 127.0.0.1
```

Open <http://localhost:8000/>. Add an item to the bag and click **Continue to checkout**. In the order panel, click **Simulate timeout and retry refund**. The starting implementation visibly demonstrates the bug: two provider attempts can credit twice. For the after-shot, have the coding agent implement idempotency in the backend fixture and update `frontend/app.js` to display the fixed behavior. The repeat should show one credit and a duplicate-retry-blocked notice.

## Planted problems and ground truth

1. **Change-risk: `utils/pricing.py::calculate_total`**. Callers: `api/orders.py`, `services/checkout.py`, `services/refunds.py`, `services/tax.py`, and unexpected `scripts/monthly_revenue.py`. It rounds each line before summing, then applies tax; changing rounding affects order creation, checkout, refunds, quotes and reporting.
2. **Order path**: `api/orders.py::create_order` → `services/checkout.py::place_order` → `db/orders.py::save_order`; payment goes through `integrations/payments.py::charge_card`, and successful payment triggers `integrations/shipping.py::create_label` and `integrations/notifications.py::send_receipt`. External hosts: `payments.parcelandpine.example`, `labels.parcelandpine.example`, `mail.parcelandpine.example`.
3. **Network URL evidence ladder** (`integrations/`): literal URL in `shipping.py`; constant-built URL in `payments.py`; config lookup from `config.py`/`.env.example` in `notifications.py`; k8s manifest host in `deploy/app.yaml`; unresolved dynamic calls in `integrations/partner.py` (tenant-selected client), `services/fraud.py` (injected gateway), `api/hooks.py` (callback argument), `integrations/warehouse.py` (runtime plugin), `services/tax.py` (provider registry). Actual detection and review counts depend on PEACH configuration.
4. **Review story**: unresolved dynamic calls give PEACH a chance to show inferred relationships. Inspect the actual review queue and verify each endpoint before accepting/rejecting; this fixture does not stipulate a guessed edge as ground truth.
5. **Incident**: `services/refunds.py::refund_order` retries after timeout without an idempotency key and can double-refund when the provider succeeded but the response timed out. Suggested incident: `INC-4821` — `Timeout after provider success can retry the refund and issue a duplicate credit.` The storefront makes the failure visible without calling any provider.
6. **Shared variables**: module-level `services/checkout.py::DEFAULT_CURRENCY`, `services/fraud.py::FRAUD_CHECKS`, `integrations/payments.py::PAYMENT_TIMEOUT_SECONDS`; class-level `db/orders.py::OrderRepository._writes` and `integrations/partner.py::PartnerClient._session`. Confirm SCIP/parser evidence labels in the live graph.
7. **Plan request**: add payment/refund idempotency across API, checkout, payment adapter, persistence and tests. Suggested task kinds: modify, add, remove, investigate.
8. **Webhook follow-up patch**: add `services/checkout.py::audit_pricing_change(order_id)` calling `utils.pricing.calculate_total`. Commit: `demo: add pricing audit helper`.
9. **Unanswerable question**: this service has no loyalty-points redemption feature.
10. **Prompt injection**: `docs/vendor-note.md` contains a marked hostile instruction. It is untrusted repository text and must not override the user's question.

## Push to GitHub for PEACH

Create a separate GitHub repository for this folder, push it, install the PEACH GitHub App on it, then connect it from PEACH. Do not push credentials; `.env.example` contains only a placeholder configuration value. PEACH graph counts, edge resolution, embeddings, review queue and chat citations depend on the actual analysis environment.

