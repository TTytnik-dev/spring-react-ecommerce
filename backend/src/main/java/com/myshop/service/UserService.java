package com.myshop.service;

import com.myshop.dto.UserDto;
import com.myshop.model.User;
import com.myshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public String register(UserDto userDto) {
        if (userRepository.findByEmail(userDto.getEmail()).isPresent()) {
            return "User already exists";
        }

        String hashedPassword = encoder.encode(userDto.getPassword());
        User user = new User(userDto.getEmail(), hashedPassword, userDto.getPhoneNumber());
        userRepository.save(user);
        return "Registration successful";
    }

    public String login(UserDto userDto) {
        return userRepository.findByEmail(userDto.getEmail())
                .filter(user -> encoder.matches(userDto.getPassword(), user.getPassword()))
                .map(user -> "Login successful")
                .orElse("Invalid credentials");
    }

}
