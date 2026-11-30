from utils.pricing import calculate_total
from services.checkout import place_order


def create_order(cart, customer):
    total = calculate_total(cart)
    return place_order(cart, customer, total)
