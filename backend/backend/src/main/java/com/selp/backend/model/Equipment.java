package com.selp.backend.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
public class Equipment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String category;
    private String conditionStatus; // e.g., GOOD, DAMAGED, NEW
    private int quantity;
    private int available;

    public Equipment() {}
}
