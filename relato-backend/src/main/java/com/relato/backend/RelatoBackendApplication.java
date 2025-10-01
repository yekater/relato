package com.relato.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.autoconfigure.r2dbc.R2dbcAutoConfiguration;
import org.springframework.boot.autoconfigure.data.r2dbc.R2dbcDataAutoConfiguration;

@SpringBootApplication
@EnableAutoConfiguration(exclude = {
		// We are using JPA, not R2DBC
		R2dbcAutoConfiguration.class,
		R2dbcDataAutoConfiguration.class
})
public class RelatoBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(RelatoBackendApplication.class, args);
	}
}
