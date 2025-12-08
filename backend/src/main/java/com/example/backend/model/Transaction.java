package com.example.backend.model;

import javax.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "transactions")
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🔥 NEW FIELD — Foreign Key link to Invoice
    @Column(name = "invoice_id")
    private Long invoiceId;

    private String description;
    private double amount;
    private String type; // income, expense
    private String category;
    private String status; // completed, pending
    private String date;
}
