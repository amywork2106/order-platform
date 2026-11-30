from db.orders import save_order
from integrations.payments import charge_card
from integrations.shipping import create_label
from integrations.notifications import send_receipt
from utils.pricing import calculate_total

DEFAULT_CURRENCY = "USD"


def place_order(cart, customer, quoted_total=None):
    total = quoted_total if quoted_total is not None else calculate_total(cart)
    payment = charge_card(customer.card_token, total)
    order = save_order(customer.id, cart, total, payment.id)
    create_label(order.id)
    send_receipt(customer.email, order.id)
    return order
