# Food Delivery Blueprint (DiDi Food–style MVP)

Este repo contiene:
- `specs/openapi_mvp.yaml` — Endpoints core (catálogo, carrito, pedidos, pagos, despacho).
- `schemas/shared_schemas.json` — Contratos JSON reutilizables (eventos, pings, idempotencia).
- `data/synthetic_eta_dataset.csv` — Dataset sintético (5k filas) para ETA/dispatch.
- `ml/train_eta_baseline.py` — Entrenamiento base (RandomForest) usando el dataset.
- `docs/architecture.md` — Diagrama (Mermaid) de arquitectura y flujo de eventos.
- `docker-compose.yml` — Servicios base (Postgres, Redis, Kafka) para desarrollo local.
- `scripts/dev_setup.sh` — Atajos para levantar entorno y generar SDKs desde OpenAPI.

## Uso rápido

```bash
# 1) Clona y entra al repo
git clone <TU_REPO_URL> food-delivery-blueprint
cd food-delivery-blueprint

# 2) Entorno local (requiere Docker)
docker compose up -d

# 3) Genera SDKs (ejemplo TypeScript con openapi-generator-cli)
bash scripts/dev_setup.sh sdk ts

# 4) Entrena ETA baseline (opcional, requiere Python 3.10+)
python -m venv .venv && source .venv/bin/activate
pip install -r ml/requirements.txt
python ml/train_eta_baseline.py
```

## Estructura
```
.
├── specs/
├── schemas/
├── data/
├── ml/
├── docs/
├── scripts/
└── docker-compose.yml
```

---

**Licencia:** MIT. Siente libre de usar/editar.

## Despliegue rápido

### Railway
1. Crea cuenta en [Railway](https://railway.app/).
2. Crea un nuevo proyecto y conecta tu repo de GitHub.
3. Configura variables de entorno (DB, REDIS, etc.) en el panel de Railway.
4. Añade servicios gestionados de PostgreSQL y Redis desde Railway.
5. Despliega la rama `main`.

### Render
1. Regístrate en [Render](https://render.com/).
2. Selecciona "New Web Service" y conecta el repo.
3. Configura el comando de build (por ejemplo, `docker build .`) y de start.
4. Usa Render Add-ons para Postgres y Redis o configura externos.
5. Despliega y monitorea logs en el dashboard.

### Fly.io
1. Instala CLI: `curl -L https://fly.io/install.sh | sh`
2. Autentícate: `fly auth login`
3. Inicializa: `fly launch` (elige región cercana a usuarios).
4. Configura `fly.toml` con los puertos/servicios.
5. `fly deploy` para subir la app.
6. Usa `fly volumes` para almacenamiento persistente si es necesario.

---


## SDK TypeScript pre-generado
- Ubicación: `sdk/typescript`
- Uso rápido:
  ```bash
  cd sdk/typescript
  npm install
  npm run build
  ```
  ```ts
  import { FoodDeliverySDK } from './dist/index.js';
  const sdk = new FoodDeliverySDK({ baseURL: 'https://api.tu-dominio.com', token: 'JWT...' });
  const me = await sdk.getMe();
  ```

## Guías de despliegue
- Railway: `docs/deploy/railway.md`
- Render: `docs/deploy/render.md`
- Fly.io: `docs/deploy/flyio.md`
