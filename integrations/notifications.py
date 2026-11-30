from config import MAIL_API_BASE


def send_receipt(email, order_id):
    return http_post(f"{MAIL_API_BASE}/messages", {"to": email, "order": order_id})
