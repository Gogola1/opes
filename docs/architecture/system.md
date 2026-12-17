# System architecture

```mermaid
sequenceDiagram
    participant U as Browser
    participant F as Next.js
    participant B as Spring Boot API
    participant D as Database
    U->>F: Open page or submit form
    F->>B: Request through content/CMS boundary
    B->>D: Read or write domain data
    D-->>B: Result
    B-->>F: DTO/HTTP response
    F-->>U: Rendered UI or validation result
```

The exact request path for each feature must be documented alongside its page and API entry.
