package com.myshop.controllers;

import com.myshop.dto.UserDto;
import com.myshop.repository.UserRepository;
import com.myshop.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import com.myshop.model.User;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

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
    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");

        Optional<User> userOptional = userRepository.findByEmail(email);
        if (userOptional.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        User user = userOptional.get();
        String resetToken = UUID.randomUUID().toString();
        userService.updateResetToken(user, resetToken);

        return ResponseEntity.ok("Reset token: " + resetToken);
    }
    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@RequestBody Map<String, String> request) {
        String token = request.get("token");
        String newPassword = request.get("newPassword");

        boolean success = userService.resetPassword(token, newPassword);

        Optional<User> userOptional = userRepository.findByResetToken(token);
        if (!success) {
            return ResponseEntity.badRequest().body("Invalid token");
        }

        return ResponseEntity.ok("Password has been reset successfully");
    }


}
