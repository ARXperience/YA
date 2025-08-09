# Despliegue en Render (infra de desarrollo)

## Requisitos
- Cuenta en Render
- Repo en GitHub

## Pasos
1. **PostgreSQL**: *New → PostgreSQL → Free* (Render gestiona el cluster). Guarda DSN.
2. **Redis**: Render Redis (si no, Upstash Redis). Guarda URL.
3. **Kafka**: Render Kafka (Beta) o provedor externo (Aiven/Redpanda Cloud). Guarda brokers/creds.
4. **Backend** (cuando lo tengas): *New → Web Service → Docker* apuntando a tu Dockerfile del GW/Orders/etc.
5. **Variables**: configura DSN de Postgres, Redis URL y Kafka brokers en cada servicio.

> Render no ejecuta `docker-compose` directamente: sube cada servicio por separado.
