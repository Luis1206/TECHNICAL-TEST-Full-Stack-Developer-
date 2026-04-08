package com.todolist.backend.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("To-Do List REST API")
                        .version("1.0.0")
                        .description("Documentación interactiva (Swagger) para la API del gestor de tareas.")
                        .contact(new Contact()
                                .name("Luis Fernando Muñoz")
                                .email("Luis120699@hotmail.com")
                                .url("https://github.com/luis1")));
    }
}
