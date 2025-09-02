package com.myshop.controllers;

import com.myshop.dto.UserDto;
import com.myshop.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.HashMap;
import java.util.Map;
import com.myshop.model.User;
import org.springframework.http.HttpStatus;


@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody UserDto userDto) {
        User savedUser = userService.register(userDto);

        Map<String, Object> response = new HashMap<>();
        if (savedUser != null) {
            response.put("status", "ok");
            response.put("message", "User registered successfully");
            response.put("email", savedUser.getEmail());
            response.put("phone", savedUser.getPhoneNumber());
            return ResponseEntity.ok(response);
        } else {
            response.put("status", "error");
            response.put("message", "User already exists");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody UserDto userDto) {
        User user = userService.login(userDto);
        Map<String, Object> response = new HashMap<>();
        if (user != null) {
            response.put("status", "ok");
            response.put("message", "Login successful");
            response.put("email", user.getEmail());
            response.put("phone", user.getPhoneNumber());
            return ResponseEntity.ok(response);
        } else {
            response.put("status", "error");
            response.put("message", "Invalid email or password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
    }
}
