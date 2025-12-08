package com.example.backend.controller;

import com.example.backend.model.Invoice;
import com.example.backend.service.InvoiceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {

    private final InvoiceService invoiceService;

    public InvoiceController(InvoiceService invoiceService) {
        this.invoiceService = invoiceService;
    }

    // GET ALL INVOICES
    @GetMapping
    public List<Invoice> getAllInvoices() {
        return invoiceService.getAllInvoices();
    }

    // CREATE INVOICE
    @PostMapping
    public Invoice createInvoice(@RequestBody Invoice invoice) {
        return invoiceService.createInvoice(invoice);
    }

    // UPDATE STATUS (Frontend uses this: PUT /api/invoices/{id}/status)
    @PutMapping("/{id}/status")
    public Invoice updateInvoiceStatus(@PathVariable Long id, @RequestBody String status) {
        return invoiceService.updateInvoiceStatus(id, status);
    }

    // MARK AS PAID (optional)
    @PutMapping("/{id}/pay")
    public Invoice markInvoicePaid(@PathVariable Long id) {
        return invoiceService.markInvoiceAsPaid(id);
    }

    // DELETE INVOICE
    @DeleteMapping("/{id}")
    public void deleteInvoice(@PathVariable Long id) {
        invoiceService.deleteInvoice(id);
    }
}
