package com.todolist.backend.dto;

import com.todolist.backend.model.Task;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Objeto de Transferencia de Datos que representa una Tarea enviada y recibida desde el API.")
public class TaskDTO {

    @Schema(description = "Identificador único", example = "1")
    private Long id;

    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title must not exceed 255 characters")
    @Schema(description = "Título de la tarea", example = "Mi Nueva Tarea de Prueba")
    private String title;

    @Size(max = 1000, message = "Description must not exceed 1000 characters")
    @Schema(description = "Descripción extendida y opcional", example = "Sub-puntos: 1. Leer correo, 2. Enviar reporte")
    private String description;

    @NotNull(message = "Completed status cannot be null")
    @Builder.Default
    @Schema(description = "Estado de completado", example = "false")
    private Boolean completed = false;

    @Schema(description = "Índice visual en pantalla para el UI (Drag & Drop)", example = "0")
    private Integer orderIndex;

    public static TaskDTO fromEntity(Task task) {
        return TaskDTO.builder()
                .id(task.getId())
                .title(task.getTitle())
                .description(task.getDescription())
                .completed(task.getCompleted())
                .orderIndex(task.getOrderIndex())
                .build();
    }

    public Task toEntity() {
        return Task.builder()
                .id(this.id)
                .title(this.title)
                .description(this.description)
                .completed(this.completed != null ? this.completed : false)
                .orderIndex(this.orderIndex)
                .build();
    }
}
