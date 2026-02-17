# Portfolio

Dark-themed developer portfolio with interactive math visualizations (Fourier epicycles + Lorenz attractor), built with React, TypeScript, Three.js, and Vite. Containerized for AWS deployment.

## Dev

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build → dist/
```

## Docker (local)

```bash
docker build -t portfolio .
docker run -p 8080:80 portfolio    # http://localhost:8080
```

---

## AWS Deployment Guide

The CI/CD pipeline is already set up via GitHub Actions. Here's what you need to configure on AWS:

### 1. Create an ECR Repository

```bash
aws ecr create-repository --repository-name portfolio --region us-east-1
```

### 2. Create an ECS Cluster (Fargate)

```bash
aws ecs create-cluster --cluster-name portfolio-cluster --region us-east-1
```

### 3. Create the Task Execution Role

If you don't already have `ecsTaskExecutionRole`:

```bash
aws iam create-role \
  --role-name ecsTaskExecutionRole \
  --assume-role-policy-document '{
    "Version": "2012-10-17",
    "Statement": [{
      "Effect": "Allow",
      "Principal": {"Service": "ecs-tasks.amazonaws.com"},
      "Action": "sts:AssumeRole"
    }]
  }'

aws iam attach-role-policy \
  --role-name ecsTaskExecutionRole \
  --policy-arn arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy
```

### 4. Create a CloudWatch Log Group

```bash
aws logs create-log-group --log-group-name /ecs/portfolio --region us-east-1
```

### 5. Register the Task Definition

Edit `.aws/task-definition.json` — replace `YOUR_ACCOUNT_ID` with your AWS account ID, then:

```bash
aws ecs register-task-definition --cli-input-json file://.aws/task-definition.json
```

### 6. Create the ECS Service

```bash
aws ecs create-service \
  --cluster portfolio-cluster \
  --service-name portfolio-service \
  --task-definition portfolio \
  --desired-count 1 \
  --launch-type FARGATE \
  --network-configuration '{
    "awsvpcConfiguration": {
      "subnets": ["subnet-XXXXX"],
      "securityGroups": ["sg-XXXXX"],
      "assignPublicIp": "ENABLED"
    }
  }'
```

Replace `subnet-XXXXX` and `sg-XXXXX` with your VPC subnet and security group (port 80 inbound).

### 7. GitHub Secrets

Add these secrets to your GitHub repo (`Settings → Secrets → Actions`):

| Secret                  | Value                        |
|-------------------------|------------------------------|
| `AWS_ACCESS_KEY_ID`     | Your IAM access key          |
| `AWS_SECRET_ACCESS_KEY` | Your IAM secret access key   |

### How it works

```
push to main
  → GitHub Actions triggers
    → Builds Docker image
      → Pushes to ECR (tagged with commit SHA + latest)
        → Updates ECS task definition with new image
          → ECS rolls out new containers (zero downtime)
```

That's it. Once set up, every push to `main` auto-deploys. No manual steps.
