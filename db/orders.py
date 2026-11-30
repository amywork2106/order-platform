from dataclasses import dataclass


@dataclass
class Order:
    id: str
    payment_id: str
    lines: list


class OrderRepository:
    _writes = 0

    def save(self, customer_id, lines, total, payment_id):
        OrderRepository._writes += 1
        return persist(customer_id, lines, total, payment_id)


def save_order(customer_id, lines, total, payment_id):
    return OrderRepository().save(customer_id, lines, total, payment_id)
