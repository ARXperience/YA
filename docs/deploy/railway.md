# Despliegue en Railway (infra de desarrollo)

## Requisitos
- Cuenta en Railway
- Railway CLI (`npm i -g @railway/cli`) opcional
- Este repo con `docker-compose.yml`

## Pasos
1. **Importa el repo** en Railway: *New Project → Deploy from GitHub → selecciona tu repo*.
2. Railway detectará `docker-compose.yml`. Habilita los servicios: `postgres`, `redis`, `kafka`.
3. **Variables** (Project Settings → Variables):
   - `POSTGRES_USER=app`, `POSTGRES_PASSWORD=app`, `POSTGRES_DB=app`
   - Añade variables para tu backend cuando lo implementes (JWT_SECRET, etc.).
4. **Ambientes**: crea `dev` y `staging` si quieres separar entornos.
5. **Networking**: expón puertos si agregas un backend (por ejemplo `GW:8080`).

> Sugerencia: Mantén `docker-compose.yml` como archivo de desarrollo local. Para prod, crea manifests
> por servicio (Dockerfile + Railway service) cuando agregues el backend.
