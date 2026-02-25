package com.myshop;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.*;
import org.springframework.test.annotation.DirtiesContext;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@DirtiesContext(classMode = DirtiesContext.ClassMode.BEFORE_EACH_TEST_METHOD)
public class AuthIntegrationTests {

    @Autowired
    private TestRestTemplate restTemplate;

    @Test
    void registrationAndLoginShouldWork() {
        String uniqueEmail = "test_" + System.currentTimeMillis() + "@example.com";

        String registerPayload = String.format("""
            {
                "email": "%s",
                "password": "secret123",
                "phoneNumber": "1234567890"
            }
            """, uniqueEmail);

        ResponseEntity<String> registerResponse = restTemplate.postForEntity(
                "/api/auth/register",
                new HttpEntity<>(registerPayload, jsonHeaders()),
                String.class
        );

        assertThat(registerResponse.getStatusCode()).isEqualTo(HttpStatus.OK);

        String loginPayload = String.format("""
            {
                "email": "%s",
                "password": "secret123"
            }
            """, uniqueEmail);

        ResponseEntity<String> loginResponse = restTemplate.postForEntity(
                "/api/auth/login",
                new HttpEntity<>(loginPayload, jsonHeaders()),
                String.class
        );

        assertThat(loginResponse.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(loginResponse.getBody()).contains("Login successful");
    }

    private HttpHeaders jsonHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        return headers;
    }
}