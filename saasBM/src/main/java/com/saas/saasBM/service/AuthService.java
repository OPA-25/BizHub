package com.saas.saasBM.service;



import com.saas.saasBM.entity.Staff;
import com.saas.saasBM.repository.StaffRepository;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final StaffRepository repository;

    public AuthService(StaffRepository repository) {
        this.repository = repository;
    }

    public Staff register(Staff staff) {
        return repository.save(staff);
    }

    public Staff loginStaff(String username, String password) {
        Staff staff = repository.findByUsername(username);
        if (staff != null && staff.getPassword().equals(password)) {
            return staff;
        }
        return null;
    }
}

