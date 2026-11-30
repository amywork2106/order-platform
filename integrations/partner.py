class PartnerClient:
    _session = None

    def call_tenant(self, tenant, payload):
        client = client_for_tenant(tenant)
        return client.request("POST", tenant.endpoint, json=payload)
