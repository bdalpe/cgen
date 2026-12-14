# postgresql

Converts `event.event` key/value pairs into an `INSERT` statement for a table.

Options:

* `connectionString` - PostgreSQL connection string
* `tableName` - Destination table name

`event.event` should be an object whose keys match the destination columns.

```yaml
outputs:
  db:
    type: postgresql
    connectionString: postgresql://postgres:postgres@localhost:5432/events
    tableName: generated_events
```
