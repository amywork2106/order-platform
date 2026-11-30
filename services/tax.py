from utils.pricing import calculate_total


def quote_taxable_order(lines):
    return calculate_total(lines)
