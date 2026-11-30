PAYMENT_TIMEOUT_SECONDS = 8
BASE = "https://payments.parcelandpine.example"


def charge_card(token, amount):
    url = BASE + "/v1/charges"
    return http_post(url, {"token": token, "amount": amount}, timeout=PAYMENT_TIMEOUT_SECONDS)
