package com.todolist.backend.controller;

import com.todolist.backend.dto.TaskDTO;
import com.todolist.backend.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@Tag(name = "Tareas", description = "Endpoints para la gestión de tareas (CRUD)")
public class TaskController {

    private final TaskService taskService;

    @Operation(summary = "Obtener todas las tareas", description = "Retorna una lista de todas las tareas ordenadas por su índice visual en pantalla.")
    @GetMapping
    public ResponseEntity<List<TaskDTO>> getAllTasks() {
        return ResponseEntity.ok(taskService.getAllTasks());
    }

    @Operation(summary = "Obtener tarea por ID", description = "Busca y retorna una tarea específica basándose en su ID de base de datos.")
    @GetMapping("/{id}")
    public ResponseEntity<TaskDTO> getTaskById(@PathVariable Long id) {
        return ResponseEntity.ok(taskService.getTaskById(id));
    }

    @Operation(summary = "Crear nueva tarea", description = "Recibe los datos de una nueva tarea, la inicializa por defecto como incompleta y le asigna un índice de ordenamiento automático.")
    @PostMapping
    public ResponseEntity<TaskDTO> createTask(@Valid @RequestBody TaskDTO taskDTO) {
        return new ResponseEntity<>(taskService.createTask(taskDTO), HttpStatus.CREATED);
    }

    @Operation(summary = "Actualizar tarea existente", description = "Actualiza el título, descripción o el estado (completado/activo) de una tarea.")
    @PutMapping("/{id}")
    public ResponseEntity<TaskDTO> updateTask(@PathVariable Long id, @Valid @RequestBody TaskDTO taskDTO) {
        return ResponseEntity.ok(taskService.updateTask(id, taskDTO));
    }

    @Operation(summary = "Eliminar tarea", description = "Borra físicamente la tarea de la base de datos.")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
        return ResponseEntity.noContent().build();
    }
    
    @Operation(summary = "Reordenar múltiples tareas", description = "Recibe un arreglo de tareas y sobreescribe el orderIndex dinámicamente de cada una (Drag and Drop).")
    @PutMapping("/reorder")
    public ResponseEntity<Void> reorderTasks(@RequestBody List<TaskDTO> tasks) {
        taskService.reorderTasks(tasks);
        return ResponseEntity.ok().build();
    }
}
