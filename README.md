# FreshFruit – React Fruit Advertisement + Chatbot

A responsive React fruit advertisement website with a rule-based JavaScript chatbot. The chatbot runs entirely in the browser and requires no paid AI API, API key, backend, or database.

## Features
- Responsive fruit advertisement landing page
- Product cards and demo cart counter
- Floating chatbot with product, price, delivery, offer and store-hour responses
- Docker multi-stage build (Node.js build + Nginx runtime)
- Kubernetes Deployment with 2 replicas, probes and NodePort Service

> This is a portfolio/demo project. Product prices, offers, store hours and contact information are sample content. Cart actions do not create real orders or process payments.

## 1. Run locally in VS Code
Install Node.js 20 or later. Open this folder in VS Code terminal:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

## 2. Build and test with Docker

```bash
docker build -t freshfruit-chatbot:1.0 .
docker run -d --name freshfruit -p 8080:80 freshfruit-chatbot:1.0
```

Open http://localhost:8080. To stop and remove:

```bash
docker stop freshfruit
docker rm freshfruit
```

## 3. Push to GitHub
Create a new empty GitHub repository named `freshfruit-chatbot`. Then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Initial FreshFruit React chatbot project"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/freshfruit-chatbot.git
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your GitHub username.

## 4. Push Docker image to Docker Hub
Create a Docker Hub repository named `freshfruit-chatbot`, then:

```bash
docker login
docker build -t YOUR_DOCKERHUB_USERNAME/freshfruit-chatbot:1.0 .
docker push YOUR_DOCKERHUB_USERNAME/freshfruit-chatbot:1.0
```

## 5. Deploy to local Kubernetes with Minikube
Start Minikube:

```bash
minikube start
```

Edit `k8s/deployment.yaml`: replace `YOUR_DOCKERHUB_USERNAME` with your Docker Hub username.

Apply the manifests:

```bash
kubectl apply -f k8s/
kubectl get deployments
kubectl get pods
kubectl get services
```

Open the application:

```bash
minikube service freshfruit-service
```

The Service uses NodePort 30080. Minikube's service command opens the correct local URL.

## 6. Useful Kubernetes commands

```bash
kubectl describe deployment freshfruit
kubectl logs deployment/freshfruit
kubectl get pods -o wide
kubectl rollout status deployment/freshfruit
kubectl delete -f k8s/
```

## Project structure

```text
freshfruit-chatbot/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
├── k8s/
│   ├── deployment.yaml
│   └── service.yaml
├── Dockerfile
├── .dockerignore
├── index.html
├── package.json
└── README.md
```

## Cost
- React + Vite: free and open source
- Rule-based chatbot: free, runs in the browser
- Docker: free for local use
- Minikube + Kubernetes: free for local learning
- GitHub public repository: free
- Docker Hub: free tier subject to Docker Hub limits

No chatbot API key is required.
