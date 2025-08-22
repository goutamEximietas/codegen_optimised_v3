{{- define "task-service.name" -}}
task-service
{{- end -}}

{{- define "task-service.fullname" -}}
{{- printf "%s-%s" .Release.Name "task-service" | trunc 63 | trimSuffix "-" -}}
{{- end -}}
