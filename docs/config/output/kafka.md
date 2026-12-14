# kafka

Publishes each event to a Kafka topic.

Options:

* `topic` - Kafka topic name
* `config` - KafkaJS client configuration

```yaml
outputs:
  kafka:
    type: kafka
    topic: events
    config:
      clientId: cgen
      brokers:
        - localhost:19092
```
