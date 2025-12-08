package com.example.backend.controller;

import com.example.backend.model.Transaction;
import com.example.backend.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.lang.NonNull;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @GetMapping
    public List<Transaction> getAllTransactions() {
        return transactionService.getAllTransactions();
    }

    @PostMapping
    public Transaction createTransaction(@RequestBody @NonNull Transaction transaction) {
        return transactionService.createTransaction(transaction);
    }

    @DeleteMapping("/{id}")
    public void deleteTransaction(@PathVariable @NonNull Long id) {
        transactionService.deleteTransaction(id);
    }

    // Extra: revenue
    @GetMapping("/revenue")
    public Double getRevenue() {
        return transactionService.getTotalRevenue();
    }

    // Extra: expenses
    @GetMapping("/expense")
    public Double getExpense() {
        return transactionService.getTotalExpense();
    }

    // Extra: filter by type
    @GetMapping("/type/{type}")
    public List<Transaction> getByType(@PathVariable String type) {
        return transactionService.getByType(type);
    }
}
