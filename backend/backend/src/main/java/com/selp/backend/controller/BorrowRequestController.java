package com.selp.backend.controller;

import com.selp.backend.model.BorrowRequest;
import com.selp.backend.model.Equipment;
import com.selp.backend.repository.BorrowRequestRepository;
import com.selp.backend.repository.EquipmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/borrow")
@CrossOrigin(origins = "http://localhost:5173")
public class BorrowRequestController {

    @Autowired
    private BorrowRequestRepository borrowRepo;

    @Autowired
    private EquipmentRepository equipmentRepo;

    // ✅ Get all requests (used by staff/admin)
    // Adds equipment name + category for better frontend display
    @GetMapping
    public List<Map<String, Object>> getAll() {
        List<BorrowRequest> requests = borrowRepo.findAll();
        List<Map<String, Object>> enrichedRequests = new ArrayList<>();

        for (BorrowRequest req : requests) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", req.getId());
            map.put("studentName", req.getStudentName());
            map.put("equipmentId", req.getEquipmentId());
            map.put("status", req.getStatus());

            // ✅ Include equipment name & category
            Equipment eq = equipmentRepo.findById(req.getEquipmentId()).orElse(null);
            if (eq != null) {
                map.put("equipmentName", eq.getName());
                map.put("category", eq.getCategory());
            } else {
                map.put("equipmentName", "Unknown");
                map.put("category", "N/A");
            }

            enrichedRequests.add(map);
        }

        return enrichedRequests;
    }

    // ✅ Get requests by student name (used by student dashboard)
    @GetMapping("/student/{name}")
    public List<Map<String, Object>> getByStudent(@PathVariable String name) {
        List<BorrowRequest> requests = borrowRepo.findByStudentName(name);
        List<Map<String, Object>> enrichedRequests = new ArrayList<>();

        for (BorrowRequest req : requests) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", req.getId());
            map.put("studentName", req.getStudentName());
            map.put("equipmentId", req.getEquipmentId());
            map.put("status", req.getStatus());

            Equipment eq = equipmentRepo.findById(req.getEquipmentId()).orElse(null);
            if (eq != null) {
                map.put("equipmentName", eq.getName());
                map.put("category", eq.getCategory());
            } else {
                map.put("equipmentName", "Unknown");
                map.put("category", "N/A");
            }

            enrichedRequests.add(map);
        }

        return enrichedRequests;
    }

    // ✅ Create new borrow request (used by student)
    @PostMapping
    public BorrowRequest create(@RequestBody BorrowRequest req) {
        Equipment eq = equipmentRepo.findById(req.getEquipmentId()).orElseThrow();

if (req.getEmail() == null || req.getEmail().isEmpty()) {
        req.setEmail(req.getStudentName().toLowerCase() + "@gmail.com");
    }

        if (eq.getAvailable() > 0) {
            eq.setAvailable(eq.getAvailable() - 1);
            equipmentRepo.save(eq);
            req.setStatus("PENDING");
            return borrowRepo.save(req);
        } else {
            req.setStatus("REJECTED");
            return borrowRepo.save(req);
        }
    }

    // ✅ Generic status update (RETURNED / APPROVED / REJECTED)
   @PutMapping("/{id}/status")
public BorrowRequest updateStatus(@PathVariable Long id, @RequestParam String status) {
    BorrowRequest req = borrowRepo.findById(id).orElseThrow();
    req.setStatus(status.toUpperCase());
    BorrowRequest saved = borrowRepo.save(req);

    // 📨 Mock email log
    if ("APPROVED".equalsIgnoreCase(status)) {
        System.out.println("EMAIL MOCK: To: " + req.getStudentName() +
                " <" + req.getEmail() + "> | Subject: Request Approved | Body: Your request for " +
                req.getEquipmentName() + " has been approved.");
    } else if ("REJECTED".equalsIgnoreCase(status)) {
        System.out.println("EMAIL MOCK: To: " + req.getStudentName() +
                " <" + req.getEmail() + "> | Subject: Request Rejected | Body: Your request for " +
                req.getEquipmentName() + " has been rejected.");
    } else if ("RETURNED".equalsIgnoreCase(status)) {
        System.out.println("EMAIL MOCK: To: " + req.getStudentName() +
                " <" + req.getEmail() + "> | Subject: Equipment Returned | Body: Thank you for returning " +
                req.getEquipmentName() + ".");
    }

    return saved;
}

    // ✅ Approve shortcut endpoint
    @PostMapping("/{id}/approve")
    public BorrowRequest approve(@PathVariable Long id) {
        BorrowRequest req = borrowRepo.findById(id).orElseThrow();
        req.setStatus("APPROVED");
        return borrowRepo.save(req);
    }


    // ✅ Reject shortcut endpoint
    @PostMapping("/{id}/reject")
    public BorrowRequest reject(@PathVariable Long id) {
        BorrowRequest req = borrowRepo.findById(id).orElseThrow();
        req.setStatus("REJECTED");
        return borrowRepo.save(req);
    }

    
}
