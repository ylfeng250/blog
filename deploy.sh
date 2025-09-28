#!/bin/bash
npm run docs:build

# 构建并替换容器
podman build -t vitepress-blog:latest .
podman rm -f blog || true
podman run -d --name blog -p 8080:80 vitepress-blog:latest
