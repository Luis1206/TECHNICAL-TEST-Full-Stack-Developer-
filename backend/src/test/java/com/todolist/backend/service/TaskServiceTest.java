package com.todolist.backend.service;

import com.todolist.backend.dto.TaskDTO;
import com.todolist.backend.model.Task;
import com.todolist.backend.repository.TaskRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TaskServiceTest {

    @Mock
    private TaskRepository taskRepository;

    @InjectMocks
    private TaskService taskService;

    @Test
    void getTaskByIdWhenTaskExistsShouldReturnTaskDTO() {
        // Arrange
        Task mockTask = Task.builder().id(1L).title("Test Task").build();
        when(taskRepository.findById(1L)).thenReturn(Optional.of(mockTask));

        // Act
        TaskDTO result = taskService.getTaskById(1L);

        // Assert
        assertNotNull(result);
        assertEquals("Test Task", result.getTitle());
        verify(taskRepository, times(1)).findById(1L);
    }

    @Test
    void getTaskByIdWhenTaskDoesNotExistShouldThrowException() {
        // Arrange
        when(taskRepository.findById(99L)).thenReturn(Optional.empty());

        // Act & Assert
        Exception exception = assertThrows(RuntimeException.class, () -> taskService.getTaskById(99L));
        assertTrue(exception.getMessage().contains("Task not found with id"));
    }
}
