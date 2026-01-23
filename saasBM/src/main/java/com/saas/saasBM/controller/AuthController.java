package com.saas.saasBM.controller;



import com.saas.saasBM.entity.Staff;
import com.saas.saasBM.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    // STAFF REGISTRATION
    @PostMapping("/register")
    public String register(@RequestBody Staff staff) {
        service.register(staff);
        return "REGISTERED";
    }

    // LOGIN (ADMIN / OWNER / STAFF)
    @PostMapping("/login")
    public String login(@RequestBody Staff user) {

        if ("admin".equals(user.getUsername()) && "admin123".equals(user.getPassword())) {
            return "ADMIN";
        }

        if ("owner".equals(user.getUsername()) && "owner123".equals(user.getPassword())) {
            return "OWNER";
        }

        Staff staff = service.loginStaff(user.getUsername(), user.getPassword());
        if (staff != null) {
            return "STAFF";
        }

        return "INVALID";
    }

    // SINGLE LOGOUT RESPONSE
    @PostMapping("/logout")
    public String logout() {
        return "LOGOUT_SUCCESS";
    }
}

