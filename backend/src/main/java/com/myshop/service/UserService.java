package com.myshop.service;

import com.myshop.dto.UserDto;
import com.myshop.model.User;
import com.myshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public User register(UserDto userDto) {

        if (userRepository.findByEmail(userDto.getEmail()).isPresent()) {
            return null;
        }

        String hashedPassword = encoder.encode(userDto.getPassword());
        User user = new User(userDto.getEmail(), hashedPassword, userDto.getPhoneNumber());
        return userRepository.save(user);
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

    }


