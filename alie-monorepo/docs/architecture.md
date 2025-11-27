# Load Balancer & Autoscaling Architecture

## AWS
- Route 53 → ALB → ECS Fargate services (web + ingestion + worker tasks as needed).
- Auto scaling policies:
  - CPU > 65%
  - Memory > 70%
  - Queue depth > 50 messages (e.g., SQS backlog per worker).
- ALB handles SSL termination and health checks; targets are Fargate tasks in private subnets.
- SQS (or Kinesis) feeds async ingestion/processing workers; RDS/ElastiCache for persistence as required.

## GCP
- Cloud Run for stateless services (web/API) with built-in autoscaling.
- Pub/Sub drives ingestion workers (Cloud Run jobs or GKE Autopilot if needed for long-running work).
- Cloud Load Balancing fronts HTTPS; IAM/Service Accounts secure Pub/Sub push/pull subscriptions.
