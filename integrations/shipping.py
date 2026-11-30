def create_label(order_id):
    return http_post("https://labels.parcelandpine.example/v2/labels", {"order_id": order_id})
