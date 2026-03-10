# E-Commerce Platform — Microservices Monorepo

A production-ready scaffold for a microservices-based e-commerce system with full containerization and Kubernetes deployment readiness.

## Architecture

```
┌─────────────┐  ┌─────────────────┐
│  Frontend   │  │  Admin          │
│  Store      │  │  Dashboard      │
│  (React)    │  │  (React)        │
└──────┬──────┘  └────────┬────────┘
       │    REST / HTTP    │
       ▼                   ▼
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│ Catalog  │ │  Order   │ │ Identity │ │   Cart   │
│ Service  │ │ Service  │ │ Service  │ │ Service  │
│ :3001    │ │ :3002    │ │ :3003    │ │ :3004    │
└────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘
     │            │            │             │
  MongoDB    PostgreSQL   PostgreSQL      Redis
```

## Quick Start

```bash
# Start everything with Docker Compose
cd infra
docker compose up --build

# Services available at:
# - Frontend Store:   http://localhost:8080
# - Admin Dashboard:  http://localhost:8081
# - Catalog API:      http://localhost:3001
# - Order API:        http://localhost:3002
# - Identity API:     http://localhost:3003
# - Cart API:         http://localhost:3004
```

## Project Structure

```
/ecommerce
  ├── /apps
  │     ├── /frontend-store         # React (Vite + Tailwind) customer storefront
  │     └── /admin-dashboard        # React (Vite + Tailwind) internal admin panel
  ├── /services
  │     ├── /catalog-service        # Product catalog (MongoDB)
  │     ├── /order-service          # Order management (PostgreSQL)
  │     ├── /identity-service       # Auth & users (PostgreSQL + JWT)
  │     └── /cart-service           # Shopping cart (Redis)
  ├── /infra
  │     ├── /k8s                    # Kubernetes manifests
  │     ├── /terraform              # AWS VPC infrastructure stub
  │     ├── docker-compose.yml      # Local development orchestration
  │     └── init-postgres.sql       # DB initialization script
  └── /github-workflows             # CI/CD pipeline definitions
```

## Tech Stack

| Layer          | Technology                    |
|----------------|-------------------------------|
| Frontend       | React 18, Vite 5, Tailwind 3  |
| Backend        | Node.js 20, Express 4         |
| Databases      | MongoDB 7, PostgreSQL 16      |
| Cache          | Redis 7                       |
| Containers     | Docker (multi-stage builds)   |
| Orchestration  | Kubernetes, Docker Compose    |
| IaC            | Terraform (AWS VPC)           |
| CI/CD          | GitHub Actions                |

## API Reference

| Service  | Endpoint           | Method | Description          |
|----------|--------------------|--------|----------------------|
| Catalog  | `/products`        | GET    | List all products    |
| Catalog  | `/products`        | POST   | Create a product     |
| Order    | `/orders`          | POST   | Create an order      |
| Order    | `/orders/:id`      | GET    | Get order by ID      |
| Identity | `/register`        | POST   | Register a user      |
| Identity | `/login`           | POST   | Login (returns JWT)  |
| Cart     | `/cart`            | POST   | Set cart items       |
| Cart     | `/cart/:userId`    | GET    | Get user's cart      |
| Cart     | `/cart/:userId`    | DELETE | Clear user's cart    |
| *All*    | `/health`          | GET    | Health check         |
