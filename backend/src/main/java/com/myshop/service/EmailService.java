package com.myshop.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendContactEmail(String name, String fromEmail, String message) {
        SimpleMailMessage mailMessage = new SimpleMailMessage();
        mailMessage.setTo("admin@myshop.com");
        mailMessage.setSubject("New Contact Form Submission from " + name);
        mailMessage.setText("From: " + name + " (" + fromEmail + ")\n\nMessage:\n" + message);
        mailSender.send(mailMessage);
    }

    public void sendResetEmail(String toEmail, String token) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject("Password Reset Request");
        message.setText("Click the link to reset your password: http://localhost:3000/reset-password?token=" + token);
        mailSender.send(message);
    }

    @Async
    public void sendWelcomeEmail(String toEmail) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject("Welcome to SafeGuard Store! 🛡️");
        message.setText("Thank you for registering!...");
        mailSender.send(message);
    }

}
