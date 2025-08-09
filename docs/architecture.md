# Arquitectura (Mermaid)

```mermaid
flowchart LR
  subgraph Apps
    A[App Cliente] -->|REST/gRPC| GW
    B[App Repartidor] -->|REST/gRPC| GW
    C[App Restaurante] -->|REST/gRPC| GW
    D[Backoffice] -->|REST/gRPC| GW
  end

  GW[API Gateway]

  subgraph Core Services
    ID[Identity/Auth]
    CT[Catalog/Search]
    CP[Cart/Pricing]
    OR[Orders]
    PY[Payments]
    DP[Dispatch]
    MC[Merchant]
    CR[Courier]
    NT[Notifications]
  end

  subgraph Infra
    DB[(PostgreSQL)]
    RD[(Redis)]
    SE[(OpenSearch)]
    MQ[[Kafka/PubSub]]
    OBJ[(S3/Blob)]
  end

  subgraph ML
    FE[Feature Store]
    ETA[ETA Service]
    MTCH[Matching Service]
  end

  GW --> ID & CT & CP & OR & PY & DP & MC & CR & NT
  OR <-->|events| MQ
  DP <-->|events| MQ
  CR <-->|pings| MQ
  ID --> DB
  OR --> DB
  CP --> RD
  CT --> SE
  NT --> OBJ
  FE --> ETA
  ETA --> DP
  MTCH --> DP
```
