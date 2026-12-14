# syslog

Writes events to a remote syslog listener over TCP.

Options:

* `host` - Remote hostname
* `port` - Remote port
* `keepAlive` - Enable TCP keepalive on each connection. Defaults to `true`.

If present, `event.severity` and `event.facility` are used to build the syslog priority. Otherwise they default to `6` and `1`. `event.metadata.host` is used as the hostname field.

```yaml
outputs:
  syslog:
    type: syslog
    host: localhost
    port: 514
```
