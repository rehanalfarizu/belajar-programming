terraform {
  required_version = ">= 1.4"
}

variable "replicas" {
  description = "Jumlah replika untuk perencanaan lab"
  type        = number
  default     = 2

  validation {
    condition     = var.replicas >= 1 && var.replicas <= 5 && floor(var.replicas) == var.replicas
    error_message = "Replika harus berupa bilangan bulat dari 1 sampai 5."
  }
}

resource "terraform_data" "release_plan" {
  input = {
    replicas          = var.replicas
    cpu_millicores    = var.replicas * 100
    memory_mebibytes  = var.replicas * 128
    database_max_conn = var.replicas * 4
  }
}

output "release_plan" {
  value = terraform_data.release_plan.output
}
