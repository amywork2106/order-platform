from utils.pricing import calculate_total


def monthly_revenue(orders):
    # Deliberately hidden caller in a reporting script.
    return sum(calculate_total(order.lines) for order in orders)
