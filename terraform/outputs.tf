output "ecr_repository_url" {
  description = "ECR repository URL"
  value       = aws_ecr_repository.app.repository_url
}

output "ec2_public_ip" {
  description = "Public IP of the ECS host — your site URL (http://IP)"
  value       = aws_instance.ecs.public_ip
}

output "ecs_cluster_name" {
  description = "ECS cluster name (for GitHub Actions)"
  value       = aws_ecs_cluster.main.name
}

output "ecs_service_name" {
  description = "ECS service name (for GitHub Actions)"
  value       = aws_ecs_service.app.name
}
