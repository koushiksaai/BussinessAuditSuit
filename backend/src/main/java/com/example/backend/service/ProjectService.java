package com.example.backend.service;

import com.example.backend.model.Project;
import com.example.backend.model.Invoice;
import com.example.backend.model.Transaction;
import com.example.backend.repository.InvoiceRepository;
import com.example.backend.repository.TransactionRepository;
import java.time.LocalDate;
import com.example.backend.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.lang.NonNull;

import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private InvoiceRepository invoiceRepository;

    @Autowired
    private TransactionRepository transactionRepository;


    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    public Project createProject(@NonNull Project project) {
        return projectRepository.save(project);
    }

    public Optional<Project> getProjectById(@NonNull Long id) {
        return projectRepository.findById(id);
    }

    public void deleteProject(@NonNull Long id) {
        projectRepository.deleteById(id);
    }

    public Project updateProject(@NonNull Long id, @NonNull Project projectDetails) {
        return projectRepository.findById(id)
                .map(project -> {
                    project.setName(projectDetails.getName());
                    project.setDescription(projectDetails.getDescription());
                    project.setDueDate(projectDetails.getDueDate());
                    project.setStartDate(projectDetails.getStartDate());
                    project.setTeam(projectDetails.getTeam());
                    project.setPriority(projectDetails.getPriority());
                    project.setStatus(projectDetails.getStatus());
                    project.setProgress(projectDetails.getProgress());

                    project.getMilestones().clear();
                    if (projectDetails.getMilestones() != null) {
                        project.getMilestones().addAll(projectDetails.getMilestones());
                    }

                    return projectRepository.save(project);
                })
                .orElse(null);
    }
    public Invoice createInvoiceForProject(Long projectId, Invoice invoice) {

        // Link invoice to its project
        invoice.setProjectId(projectId);
        invoice.setStatus("pending");

        // Save invoice
        Invoice savedInvoice = invoiceRepository.save(invoice);

        // Auto-create transaction for this invoice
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

}
