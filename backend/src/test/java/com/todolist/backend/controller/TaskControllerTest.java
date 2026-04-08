package com.todolist.backend.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.todolist.backend.dto.TaskDTO;
import com.todolist.backend.service.TaskService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(TaskController.class)
class TaskControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private TaskService taskService;

    @Test
    void getAllTasksShouldReturn200AndList() throws Exception {
        // Arrange
        TaskDTO mockTask = TaskDTO.builder().id(1L).title("API Test").build();
        when(taskService.getAllTasks()).thenReturn(List.of(mockTask));

        // Act & Assert
        mockMvc.perform(get("/api/tasks")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$[0].title").value("API Test"));
    }

    @Test
    void createTaskWithValidDataShouldReturn201() throws Exception {
        // Arrange
        TaskDTO requestBody = TaskDTO.builder().title("New Task").build();
        TaskDTO savedTask = TaskDTO.builder().id(1L).title("New Task").build();
        
        when(taskService.createTask(any(TaskDTO.class))).thenReturn(savedTask);

        // Act & Assert
        mockMvc.perform(post("/api/tasks")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(requestBody)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.title").value("New Task"));
    }

    @Test
    void createTaskWithInvalidDataShouldReturn400() throws Exception {
        // Arrange: Missing title triggers @NotBlank validation
        TaskDTO requestBody = TaskDTO.builder().title("").build();

        // Act & Assert
        mockMvc.perform(post("/api/tasks")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(requestBody)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.title").exists());
    }
}
