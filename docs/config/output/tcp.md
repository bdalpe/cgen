# tcp

Writes `event.event` followed by a newline to a TCP socket.

Options:

* `host` - Remote hostname
* `port` - Remote port
* `keepAlive` - Enable TCP keepalive on each connection. Defaults to `true`.

```yaml
outputs:
  tcp:
    type: tcp
    host: localhost
    port: 9000
```
