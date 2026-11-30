def relay(callback_url, event):
    # URL arrives from caller; static host resolution is not possible here.
    return http_post(callback_url, event)
