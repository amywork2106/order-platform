FRAUD_CHECKS = ["velocity", "address", "device"]
_gateway = None


def evaluate_order(order):
    return _gateway.check(order, FRAUD_CHECKS)
