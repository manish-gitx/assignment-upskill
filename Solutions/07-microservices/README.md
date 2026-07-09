# Microservices Hands-On

Projects included:
- `account-service`: `/accounts/{number}` sample bank account endpoint.
- `loan-service`: `/loans/{number}` sample loan endpoint.
- `eureka-server`: service registry.
- `api-gateway`: Spring Cloud Gateway routes `/account-service/**` and `/loan-service/**` through discovery.

Start order: Eureka, account service, loan service, gateway.
