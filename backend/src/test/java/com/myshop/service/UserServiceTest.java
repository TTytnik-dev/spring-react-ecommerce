package com.myshop.service;

import com.myshop.dto.UserDto;
import com.myshop.model.User;
import com.myshop.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private EmailService emailService;

    @InjectMocks
    private UserService userService;

    private UserDto testUserDto;
    private User testUser;
    private BCryptPasswordEncoder encoder;

    @BeforeEach
    void setUp() {
        encoder = new BCryptPasswordEncoder();

        testUserDto = new UserDto();
        testUserDto.setEmail("test@example.com");
        testUserDto.setPassword("password123");
        testUserDto.setName("John Doe");

        testUser = new User("test@example.com", encoder.encode("password123"), "12345");
        testUser.setRole("USER");
    }
    @Test
    void register_ShouldSaveUserAndSendEmail_WhenEmailIsUnique() {
        when(userRepository.findByEmail(testUserDto.getEmail())).thenReturn(Optional.empty());
        when(userRepository.save(any(User.class))).thenReturn(testUser);

        User savedUser = userService.register(testUserDto);

        assertNotNull(savedUser);
        assertEquals("test@example.com", savedUser.getEmail());

        verify(userRepository, times(1)).save(any(User.class));
        verify(emailService, times(1)).sendWelcomeEmail(savedUser.getEmail());
    }

    @Test
    void register_ShouldReturnNull_WhenEmailAlreadyExists() {
        when(userRepository.findByEmail(testUserDto.getEmail())).thenReturn(Optional.of(testUser));
        User savedUser = userService.register(testUserDto);
        assertNull(savedUser);
        verify(userRepository, never()).save(any(User.class));
        verify(emailService, never()).sendWelcomeEmail(anyString());
    }

    @Test
    void login_ShouldReturnUser_WhenCredentialsAreCorrect() {
        when(userRepository.findByEmail(testUserDto.getEmail())).thenReturn(Optional.of(testUser));
        User loggedInUser = userService.login(testUserDto);
        assertNotNull(loggedInUser);
        assertEquals("test@example.com", loggedInUser.getEmail());
    }

    @Test
    void login_ShouldReturnNull_WhenPasswordIsIncorrect() {
        when(userRepository.findByEmail(testUserDto.getEmail())).thenReturn(Optional.of(testUser));
        testUserDto.setPassword("wrongPassword");
        User loggedInUser = userService.login(testUserDto);
        assertNull(loggedInUser);
    }
}