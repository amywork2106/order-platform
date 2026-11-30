from utils.pricing import calculate_total


def refund_order(order, provider):
    # Fragile: retry after timeout can duplicate a successful provider refund.
    for attempt in range(3):
        try:
            return provider.refund(order.payment_id, calculate_total(order.lines))
        except TimeoutError:
            if attempt == 2:
                raise
