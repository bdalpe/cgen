# http

Sends each event to an HTTP endpoint with `POST` and `application/json`.

Options:

* `endpoint` - Full URL to send requests to
* `headers` - Optional map of extra HTTP headers

```yaml
outputs:
  webhook:
    type: http
    endpoint: http://localhost:8080/events
    headers:
      Authorization: Bearer token
```
