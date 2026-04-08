package com.todolist.backend.service;

import com.todolist.backend.dto.TaskDTO;
import com.todolist.backend.model.Task;
import com.todolist.backend.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;

    public List<TaskDTO> getAllTasks() {
        return taskRepository.findAllByOrderByOrderIndexAsc()
                .stream()
                .map(TaskDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public TaskDTO getTaskById(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        return TaskDTO.fromEntity(task);
    }

    public TaskDTO createTask(TaskDTO taskDTO) {
        Task task = taskDTO.toEntity();
        if (task.getOrderIndex() == null) {
            long count = taskRepository.count();
            task.setOrderIndex((int) count);
        }
        return TaskDTO.fromEntity(taskRepository.save(task));
    }

    public TaskDTO updateTask(Long id, TaskDTO taskDetails) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));

        task.setTitle(taskDetails.getTitle());
        task.setDescription(taskDetails.getDescription());
        task.setCompleted(taskDetails.getCompleted());
        if (taskDetails.getOrderIndex() != null) {
            task.setOrderIndex(taskDetails.getOrderIndex());
        }
        return TaskDTO.fromEntity(taskRepository.save(task));
    }

    public void deleteTask(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        taskRepository.delete(task);
    }

    public void reorderTasks(List<TaskDTO> tasks) {
        for (int i = 0; i < tasks.size(); i++) {
            TaskDTO taskToUpdate = tasks.get(i);
            Task existingTask = taskRepository.findById(taskToUpdate.getId())
                    .orElseThrow(() -> new RuntimeException("Task not found"));
            existingTask.setOrderIndex(i);
            taskRepository.save(existingTask);
        }
    }
}
