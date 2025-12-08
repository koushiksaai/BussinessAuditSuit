package com.example.backend.repository;

import com.example.backend.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    Optional<Transaction> findByDescription(String description);

    // 🔥 Get the transaction linked to a specific invoice
    Optional<Transaction> findByInvoiceId(Long invoiceId);


    // 🔥 Get all transactions by type (income / expense)
    List<Transaction> findByType(String type);

    // 🔥 Sum of income or expense
    @Query("SELECT COALESCE(SUM(t.amount), 0) FROM Transaction t WHERE t.type = :type")
    Double sumAmountByType(@Param("type") String type);
}
