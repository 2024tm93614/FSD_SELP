package com.selp.backend.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Entity
@Getter @Setter
public class BorrowRequest {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String studentName;
    private String equipmentName;
    private Long equipmentId;
    private String email; 
    private String status;      // PENDING, APPROVED, REJECTED, RETURNED
    private LocalDateTime requestDate = LocalDateTime.now();
}
