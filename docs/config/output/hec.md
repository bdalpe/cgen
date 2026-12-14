# hec

Sends events to the Splunk HTTP Event Collector.

Options:

* `endpoint` - HEC endpoint URL
* `authToken` - Splunk HEC token
* `headers` - Optional extra HTTP headers

The output uses event metadata for Splunk fields such as `host`, `source`, `sourcetype`, and `index`.

```yaml
outputs:
  splunk:
    type: hec
    endpoint: http://localhost:8088/services/collector/event
    authToken: 00000000-0000-0000-0000-000000000000
```
