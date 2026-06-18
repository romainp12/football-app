# Football Stats App

Application web affichant le classement des buteurs en football.

- **Backend** : Node.js + Express (API REST)
- **Frontend** : Nginx servant une page HTML/JS
- **Base de données** : MongoDB (NoSQL)

---

## Étapes d'exécution

### 1. Docker (local)

```bash
cd football-app

# Construire et lancer tous les services
docker compose up --build

# L'app est accessible sur http://localhost:8080
```

Pour arrêter :
```bash
docker compose down
```

---

### 2. Kubernetes (avec minikube)

#### Prérequis
```bash
# Installer minikube
brew install minikube

# Démarrer le cluster
minikube start
```

#### Build des images dans minikube
```bash
# Pointer Docker vers le daemon de minikube
eval $(minikube docker-env)

# Construire les images
docker build -t football-backend:latest ./backend
docker build -t football-frontend:latest ./frontend
```

#### Déployer
```bash
kubectl apply -f k8s/mongo-pvc.yaml
kubectl apply -f k8s/mongo-deployment.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/hpa.yaml
```

#### Accéder à l'app
```bash
minikube service frontend
```

#### Vérifier les pods
```bash
kubectl get pods
kubectl get services
```

---

## Commandes utiles

| Commande | Description |
|---|---|
| `docker compose up --build` | Lancer en local |
| `docker compose down` | Arrêter |
| `kubectl get pods` | Voir les pods K8s |
| `kubectl logs <pod>` | Logs d'un pod |
| `kubectl describe pod <pod>` | Détails d'un pod |
| `minikube service frontend` | Ouvrir l'app K8s dans le navigateur |
