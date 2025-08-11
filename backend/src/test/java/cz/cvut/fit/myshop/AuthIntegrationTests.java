package com.myshop;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.*;
import com.myshop.MyShopApplication;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
public class AuthIntegrationTests {

    @Autowired
    private TestRestTemplate restTemplate;

    @Test
    void registrationAndLoginShouldWork() {
        String registerPayload = """
            {
                "email": "test@example.com",
                "password": "secret123",
                "phoneNumber": "1234567890"
            }
            """;

        ResponseEntity<String> registerResponse = restTemplate.postForEntity(
                "/api/auth/register",
                new HttpEntity<>(registerPayload, jsonHeaders()),
                String.class
        );

        assertThat(registerResponse.getStatusCode()).isEqualTo(HttpStatus.OK);

        String loginPayload = """
            {
                "email": "test@example.com",
                "password": "secret123"
            }
            """;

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
