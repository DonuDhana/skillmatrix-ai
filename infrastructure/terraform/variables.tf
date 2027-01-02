# Declares non-sensitive project and deployment settings for future infrastructure.
variable "project_name" {
  description = "Name used to identify SkillMatrix AI resources."
  type        = string
  default     = "skillmatrix-ai"
}

variable "environment" {
  description = "Deployment environment name."
  type        = string
  default     = "dev"
}

variable "aws_region" {
  description = "AWS region for future resources."
  type        = string
  default     = "ap-south-1"
}
