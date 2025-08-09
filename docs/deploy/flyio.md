# Despliegue en Fly.io (infra y microservicios)

## Requisitos
- Cuenta en Fly.io
- Fly CLI (`flyctl`)

## Pasos
1. **Crea una app** por servicio (ej. `orders`, `dispatch`, `gateway`):  
   ```bash
   fly launch --name your-gateway --dockerfile ./Gateway.Dockerfile
   ```
2. **Postgres** gestionado:  
   ```bash
   fly pg create --name your-pg --region mia
   fly pg attach your-pg -a your-gateway
   ```
3. **Redis**: Upstash (partner) o VM propia.
4. **Kafka**: Aiven/Redpanda Cloud; configura env `KAFKA_BROKERS` en cada app.
5. **Secrets**:  
   ```bash
   fly secrets set JWT_SECRET=xxx
   ```
6. **Deploy**: `fly deploy` en cada servicio.

> Tip: usa `fly machines` para correr workers/event consumers con autoscaling ligero.
