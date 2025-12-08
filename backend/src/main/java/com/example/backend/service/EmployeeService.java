package com.example.backend.service;

import com.example.backend.model.Employee;
import com.example.backend.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee createEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    public Employee updateEmployee(Long id, Employee update) {
        return employeeRepository.findById(id)
                .map(emp -> {
                    emp.setName(update.getName());
                    emp.setRole(update.getRole());
                    emp.setAttendance(update.getAttendance());
                    emp.setTasksCompleted(update.getTasksCompleted());
                    emp.setHoursWorked(update.getHoursWorked());
                    emp.setDepartment(update.getDepartment());
                    return employeeRepository.save(emp);
                })
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
    }
}
