def load_plugin(name):
    plugin = plugin_registry[name]
    return plugin.transport.send(plugin.endpoint, {})
