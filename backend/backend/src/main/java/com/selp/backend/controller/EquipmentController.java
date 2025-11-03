package com.selp.backend.controller;

import com.selp.backend.model.Equipment;
import com.selp.backend.repository.EquipmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipment")
@CrossOrigin(origins = "http://localhost:5173")
public class EquipmentController {

    @Autowired
    private EquipmentRepository repo;

    // 🔹 Get all equipment
    @GetMapping
    public List<Equipment> getAll() {
        return repo.findAll();
    }

    // 🔹 Get available equipment only
    @GetMapping("/available")
    public List<Equipment> getAvailable() {
        return repo.findByAvailableGreaterThan(0);
    }

    // 🔹 Add new equipment (Admin)
    @PostMapping
    public Equipment add(@RequestBody Equipment equipment) {
        return repo.save(equipment);
    }

    // 🔹 Update equipment (Admin)
    @PutMapping("/{id}")
    public Equipment update(@PathVariable Long id, @RequestBody Equipment updated) {
        Equipment eq = repo.findById(id).orElseThrow();
        eq.setName(updated.getName());
        eq.setCategory(updated.getCategory());
        eq.setConditionStatus(updated.getConditionStatus());
        eq.setQuantity(updated.getQuantity());
        eq.setAvailable(updated.getAvailable());
        return repo.save(eq);
    }

    // 🔹 Delete equipment (Admin)
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
