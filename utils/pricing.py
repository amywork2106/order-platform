def calculate_total(lines):
    # Bug: line-level rounding can drift from a single aggregate calculation.
    subtotal = sum(round(float(line["price"]) * int(line["quantity"]), 2) for line in lines)
    return round(subtotal * 1.0825, 2)
