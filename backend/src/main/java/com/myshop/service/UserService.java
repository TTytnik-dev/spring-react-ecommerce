package com.myshop.service;

import com.myshop.dto.UserDto;
import com.myshop.model.User;
import com.myshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public User register(UserDto userDto) {

        if (userRepository.findByEmail(userDto.getEmail()).isPresent()) {
            return null;
        }

        String hashedPassword = encoder.encode(userDto.getPassword());
        User user = new User(userDto.getEmail(), hashedPassword, userDto.getPhoneNumber());
        user.setName(userDto.getName());
        user.setRole("USER");
        User savedUser = userRepository.save(user);

        if (savedUser != null) {
            try {
                emailService.sendWelcomeEmail(savedUser.getEmail());
            } catch (Exception e) {
                System.err.println("Error sending welcome email: " + e.getMessage());
            }
        }

        return savedUser;
    }

    public User login(UserDto userDto) {
        Optional<User> userOpt = userRepository.findByEmail(userDto.getEmail());

        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (encoder.matches(userDto.getPassword(), user.getPassword())) {
                return user;
            }
        }

        return null;
    }

    public void updateResetToken(User user, String token) {
        user.setResetToken(token);
        userRepository.save(user);

        emailService.sendResetEmail(user.getEmail(), token);
    }

    public boolean resetPassword(String token, String newPassword) {
        Optional<User> userOpt = userRepository.findByResetToken(token);
        if (userOpt.isEmpty()) return false;

        User user = userOpt.get();
        String hashedPassword = encoder.encode(newPassword);
        user.setPassword(hashedPassword);
        user.setResetToken(null);
        userRepository.save(user);
        return true;
    }

    public User updateUser(String email, UserDto updateDto) {
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isPresent()) {
            User user = userOpt.get();

            user.setName(updateDto.getName());
            user.setPhoneNumber(updateDto.getPhoneNumber());

            user.setStreet(updateDto.getStreet());
            user.setHouseNumber(updateDto.getHouseNumber());
            user.setCity(updateDto.getCity());
            user.setCountry(updateDto.getCountry());
            user.setPsc(updateDto.getPsc());

            return userRepository.save(user);
        }
        return null;
    }

    }


