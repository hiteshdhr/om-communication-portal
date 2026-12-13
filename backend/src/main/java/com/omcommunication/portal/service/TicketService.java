package com.omcommunication.portal.service;

import com.omcommunication.portal.model.Ticket;
import com.omcommunication.portal.repository.TicketRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class TicketService {

    private static final SecureRandom RANDOM = new SecureRandom();
    private static final int MAX_NUMBER_ATTEMPTS = 5;

    private final TicketRepository ticketRepository;

    public TicketService(TicketRepository ticketRepository) {
        this.ticketRepository = ticketRepository;
    }

    // 8 digits (90M combinations) so numbers neither collide under load nor can be
    // walked by a bot. Older 4-5 digit tickets still track normally.
    private String generateTicketNumber() {
        int num = 10_000_000 + RANDOM.nextInt(90_000_000);
        return "OM-TICK-" + num;
    }

    public Ticket createTicket(Ticket submitted) {
        Ticket ticket = new Ticket();
        ticket.setClientName(submitted.getClientName());
        ticket.setPhone(submitted.getPhone());
        ticket.setInstallationAddress(submitted.getInstallationAddress());
        ticket.setIssueCategory(submitted.getIssueCategory());
        ticket.setDescription(submitted.getDescription());
        ticket.setInstallationId(submitted.getInstallationId());
        if (submitted.getPriority() != null) ticket.setPriority(submitted.getPriority());
        ticket.setStatus(Ticket.Status.OPEN);
        ticket.setCreatedAt(LocalDateTime.now());

        for (int attempt = 1; ; attempt++) {
            ticket.setTicketNumber(generateTicketNumber());
            try {
                return ticketRepository.saveAndFlush(ticket);
            } catch (DataIntegrityViolationException e) {
                if (attempt >= MAX_NUMBER_ATTEMPTS) throw e;
                ticket.setId(null);
            }
        }
    }

    public Ticket getByTicketNumber(String ticketNumber) {
        return ticketRepository.findByTicketNumber(ticketNumber)
                .orElseThrow(() -> new RuntimeException("Ticket not found: " + ticketNumber));
    }

    public List<Ticket> getAllTickets() {
        return ticketRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    public Ticket updateTicket(UUID id, Ticket updates) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket not found: " + id));
        if (updates.getStatus() != null) ticket.setStatus(updates.getStatus());
        if (updates.getPriority() != null) ticket.setPriority(updates.getPriority());
        if (updates.getAssignedTechnician() != null) ticket.setAssignedTechnician(updates.getAssignedTechnician());
        return ticketRepository.save(ticket);
    }

    public long countByStatus(Ticket.Status status) {
        return ticketRepository.findAll().stream()
                .filter(t -> t.getStatus() == status)
                .count();
    }

    public void deleteTicket(UUID id) {
        if (!ticketRepository.existsById(id)) {
            throw new RuntimeException("Ticket not found: " + id);
        }
        ticketRepository.deleteById(id);
    }
}
