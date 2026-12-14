# Interval

The interval generator creates events at a fixed interval. This interval is specified in seconds.

Example:
```yaml
generators:
  simple:
    interval: 1
    samples:
      - hello
```

Would generate an event with the payload of `hello` every 1 second.
