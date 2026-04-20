package com.example.econocom_prueba.service;

import com.example.econocom_prueba.dto.LoginRequest;
import com.example.econocom_prueba.dto.LoginResponse;
import com.example.econocom_prueba.utils.JwtUtil;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    public LoginResponse login(LoginRequest request) {

        if ("test@test.com".equals(request.getEmail()) &&
                "1234".equals(request.getPassword())) {

            String token = JwtUtil.generateToken(request.getEmail());
            return new LoginResponse(token);
        }

        throw new RuntimeException("Credenciales inválidas");
    }
}
