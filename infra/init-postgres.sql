-- This script runs on first PostgreSQL startup to create
-- separate databases for the order and identity services.
-- Each service gets its own database for proper data isolation.

CREATE DATABASE orders;
CREATE DATABASE identity;
