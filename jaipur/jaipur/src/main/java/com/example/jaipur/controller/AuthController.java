
package com.example.jaipur.controller;

import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import com.example.jaipur.model.*;
import com.example.jaipur.repository.*;
import com.example.jaipur.service.EmailService;

@Controller
public class AuthController {

    @Autowired UserRepository userRepo;
    @Autowired OtpTokenRepository otpRepo;
    @Autowired EmailService emailService;

    @GetMapping("/register")
    public String registerPage() {
        return "register";
    }

    @PostMapping("/send-otp")
    public String sendOtp(@RequestParam String name,
                          @RequestParam String email,
                          @RequestParam String password,
                          Model model) {

        String otp = String.valueOf(new Random().nextInt(900000) + 100000);

        otpRepo.save(new OtpToken(null, email, otp,
                System.currentTimeMillis() + 5 * 60 * 1000));

        emailService.sendOtp(email, otp);

        model.addAttribute("name", name);
        model.addAttribute("email", email);
        model.addAttribute("password", password);

        return "verify-otp";
    }

    @PostMapping("/verify-otp")
    public String verifyOtp(@RequestParam String name,
                            @RequestParam String email,
                            @RequestParam String password,
                            @RequestParam String otp,
                            Model model) {

        var token = otpRepo.findByEmail(email);

        if (token.isPresent()
                && token.get().getOtp().equals(otp)
                && token.get().getExpiryTime() > System.currentTimeMillis()) {

            userRepo.save(new User(null, name, email, password, true));
            otpRepo.delete(token.get());

            return "redirect:/login";
        }

        model.addAttribute("error", "Invalid or Expired OTP");
        return "verify-otp";
    }
}
