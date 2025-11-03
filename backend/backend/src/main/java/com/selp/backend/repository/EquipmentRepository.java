package com.selp.backend.repository;

import com.selp.backend.model.Equipment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EquipmentRepository extends JpaRepository<Equipment, Long> {
    List<Equipment> findByCategoryContainingIgnoreCase(String category);
    List<Equipment> findByAvailableGreaterThan(int available);
}
