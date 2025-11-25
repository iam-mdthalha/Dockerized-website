# 🐳 Dockerized Static Website

A simple static website served with Nginx in a Docker container. Learn Docker basics: Dockerfile, image building, and container management.

![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=flat&logo=nginx&logoColor=white)

## Prerequisites

- Docker installed ([Download here](https://www.docker.com/products/docker-desktop/))
- Verify: `docker --version`

## Project Structure

```
dockerized-website/
├── Dockerfile       # Docker build instructions
├── index.html       # Main page
├── style.css        # Styles
└── script.js        # Interactive features
└── readme.md
```

## Quick Start

### 1. Build the Image
```bash
docker build -t my-static-website .
```

### 2. Run the Container
```bash
docker run -d -p 8080:80 --name my-website my-static-website
```

### 3. View Website
Open browser: `http://localhost:8080`

## Essential Commands

### Container Management
```bash
docker ps                    # View running containers
docker ps -a                 # View all containers
docker stop my-website       # Stop container
docker start my-website      # Start container
docker restart my-website    # Restart container
docker logs my-website       # View logs
docker rm my-website         # Remove container
docker rm -f my-website      # Force remove (running container)
```

### Image Management
```bash
docker images                # List images
docker rmi my-static-website # Remove image
```

### After Making Changes
```bash
docker rm -f my-website
docker build -t my-static-website .
docker run -d -p 8080:80 --name my-website my-static-website
```

## Dockerfile Explained

```dockerfile
FROM nginx:alpine                              # Use Nginx on Alpine Linux
COPY index.html /usr/share/nginx/html/         # Copy HTML file
COPY style.css /usr/share/nginx/html/          # Copy CSS file
COPY script.js /usr/share/nginx/html/          # Copy JS file
EXPOSE 80                                      # Document port 80
```

## Common Issues

**Port in use:**
```bash
docker run -d -p 8081:80 --name my-website my-static-website
```

**Container name exists:**
```bash
docker rm -f my-website
```

**Changes not showing:**
```bash
# Rebuild after file changes
docker build -t my-static-website .
```

## What You Learn

- Writing Dockerfiles
- Building images with `docker build`
- Running containers with `docker run`
- Port mapping (`-p` flag)
- Container lifecycle (start/stop/remove)
- Image management

## Next Steps

- Add Docker Compose for multi-container apps
- Use volumes for persistent data
- Deploy to cloud (AWS/Azure/GCP)
- Implement CI/CD pipelines
---

**Made with 🐳 Docker**
