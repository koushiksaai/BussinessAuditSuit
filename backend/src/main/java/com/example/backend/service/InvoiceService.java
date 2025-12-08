package com.example.backend.service;

import com.example.backend.model.Invoice;
import com.example.backend.model.Transaction;
import com.example.backend.repository.InvoiceRepository;
import com.example.backend.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class InvoiceService {

    private final InvoiceRepository invoiceRepository;
    private final TransactionRepository transactionRepository;

    public InvoiceService(InvoiceRepository invoiceRepository,
                          TransactionRepository transactionRepository) {
        this.invoiceRepository = invoiceRepository;
        this.transactionRepository = transactionRepository;
    }

    // GET ALL
    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    // CREATE INVOICE
    public Invoice createInvoice(Invoice invoice) {

        invoice.setStatus("pending"); // default

        Invoice savedInvoice = invoiceRepository.save(invoice);

        // Auto-create transaction
        Transaction t = new Transaction();
        t.setInvoiceId(savedInvoice.getId());
        t.setAmount(savedInvoice.getAmount());
        t.setStatus("pending");
        t.setType("income");
        t.setCategory("invoice");
        t.setDescription("Invoice " + savedInvoice.getNumber());
        t.setDate(LocalDate.now().toString());

        transactionRepository.save(t);

        return savedInvoice;
    }

    // MARK AS PAID (used by /pay)
    public Invoice markInvoiceAsPaid(Long invoiceId) {
        return updateInvoiceStatus(invoiceId, "paid");
    }

    // DELETE
    public void deleteInvoice(Long id) {
        invoiceRepository.deleteById(id);
    }

    // UPDATE STATUS (used by /status endpoint)
    public Invoice updateInvoiceStatus(Long id, String status) {

        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found"));

        invoice.setStatus(status);
        invoiceRepository.save(invoice);

        Transaction t = transactionRepository.findByInvoiceId(id)
                .orElse(null);

        if (t != null) {

            if (status.equalsIgnoreCase("paid")) {
                t.setStatus("completed");
                t.setDate(LocalDate.now().toString());
            } else if (status.equalsIgnoreCase("pending")) {
                t.setStatus("pending");
            }

            transactionRepository.save(t);
        }

        return invoice;
    }
}
