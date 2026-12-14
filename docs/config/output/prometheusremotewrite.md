# prometheusremotewrite

Writes metrics to a Prometheus `remote_write` endpoint.

Options:

* `url` - Remote write endpoint URL
* `mode` - `metrics` (default) or `timeseries`
* `auth` - Optional basic auth credentials
* `labels` - Optional labels added to outgoing metrics
* `headers` - Optional extra HTTP headers
* `timeout` - Optional request timeout

When `mode: metrics`, `event.event` must be an object whose values are numbers.

```yaml
outputs:
  metrics:
    type: prometheusremotewrite
    url: http://localhost:9090/api/v1/write
    labels:
      job: cgen
```

When `mode: timeseries`, `event.event` must be a Prometheus remote write timeseries object or an array of timeseries objects.
