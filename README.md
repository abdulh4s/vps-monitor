# VPS Monitor

A lightweight server monitoring application built with Python, FastAPI, and psutil. It provides a web dashboard for viewing system resource usage and application health.

## Features

- Hostname
- CPU usage and logical core count
- Memory usage
- Disk usage
- System uptime
- Application health status
- Automatic dashboard refresh

## Technology Stack

- Python
- FastAPI
- psutil
- HTML, CSS, and JavaScript
- Docker
- Docker Compose

## Run Locally

### 1. Create and activate a virtual environment

    python -m venv .venv
    source .venv/bin/activate

### 2. Install dependencies

    pip install -r requirements.txt

### 3. Start the application

    uvicorn app.main:app --reload

Open http://localhost:8000 in your browser.

## Run with Docker Compose

    docker compose up -d --build

Open http://localhost:8000.

To stop the application:

    docker compose down

## API Endpoints

| Endpoint | Description |
|---|---|
| /api/health | Application health status |
| /api/metrics | System resource metrics |

## Project Structure

    vps-monitor/
    ├── app/
    │   ├── __init__.py
    │   ├── main.py
    │   ├── metrics.py
    │   └── static/
    │       ├── app.js
    │       ├── index.html
    │       └── style.css
    ├── compose.yaml
    ├── Dockerfile
    ├── .dockerignore
    ├── requirements.txt
    └── README.md

## Purpose

VPS Monitor serves as a sample application for demonstrating application deployment and VPS administration.
