terraform {
  required_version = ">= 1.5"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  # After first apply, uncomment this to store state in S3:
  # backend "s3" {
  #   bucket = "vadim-terraform-state"
  #   key    = "portfolio/terraform.tfstate"
  #   region = "eu-west-1"
  # }
}
