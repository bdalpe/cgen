# Config

A YAML config defines how cgen creates, processes, and delivers events.

| Field | Purpose |
| --- | --- |
| [`generators`](#generators) | Give each event source a name and define its schedule and sample messages. |
| [`pipelines`](#pipelines) | Define named sequences of processing steps. Omit this section if no route uses a pipeline. |
| [`outputs`](#outputs) | Give each destination a name and configure how it receives events. |
| [`routes`](#routes) | List the connections between generators, optional pipelines, and outputs. |

## Example Config File

Every second, `simple` generates a greeting. The `tokenizer` pipeline replaces <code v-pre>{{world}}</code> with a random choice from `pickFrom`, and the `console` output prints the event.

```yaml
generators:
  simple:
    interval: 1
    samples:
      - hello, {{world}}!
pipelines:
  tokenizer:
    - type: token
      token: world
      pickFrom:
        - world
        - you
        - there
outputs:
  console:
    type: console
routes:
  - generator: simple
    pipelines:
      - tokenizer
    output: console
```

## Generators

Each key under `generators` names a source that a route can reference. The [interval generator](./generator/interval) uses `interval` to set the time between events in seconds and `samples` to supply one or more message templates.

## Pipelines

Each key under `pipelines` names a list of steps. cgen runs the steps in the order listed. Each step has a `type` that selects a function and additional fields that configure it.

In the example, `type: token` selects the [random replacement function](./pipeline/functions/random). The `token` field identifies the [placeholder](./token/) in the sample, and `pickFrom` lists its possible replacements.

## Outputs

Each key under `outputs` names a destination. The `type` field selects the output and determines which settings it accepts. For example, a destination named `archive` can use the [S3 output](./output/s3) by setting `type: s3`.

## Routes

Each entry in `routes` connects one generator to one or more outputs. Use the names you defined above.

| Field | Required | Value |
| --- | --- | --- |
| `generator` | Yes | One name from `generators`. |
| `pipelines` | No | A list of names from `pipelines`, in execution order. Omit it to send events directly to the outputs. |
| `output` | Yes | One name from `outputs` or a list of one or more names. |

To send the original greetings to both the console and S3, keep the `simple` generator from the example and replace its `outputs` and `routes` sections with the following YAML. This route skips `tokenizer`, so the placeholder stays in the message.

```yaml
outputs:
  console:
    type: console
  archive:
    type: s3
    bucket: logs
    partition: "year=${new Date(event.time).getFullYear()}"
    spoolSize: 25000
    flushInterval: 60000
    s3config:
      endPoint: "http://localhost:9000"
      credentials:
        accessKey: minioadmin
        secretKey: minioadmin
routes:
  - generator: simple
    output:
      - console
      - archive
```
