package com.omcommunication.portal.service;

import com.omcommunication.portal.model.Inquiry;
import com.omcommunication.portal.repository.InquiryRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class InquiryService {

    private final InquiryRepository inquiryRepository;

    public InquiryService(InquiryRepository inquiryRepository) {
        this.inquiryRepository = inquiryRepository;
    }

    // Copy only customer-entered fields into a fresh entity. Saving the request body
    // directly let a submitted "id" overwrite an existing lead.
    public Inquiry submitInquiry(Inquiry submitted) {
        Inquiry inquiry = new Inquiry();
        inquiry.setClientName(submitted.getClientName());
        inquiry.setCompanyName(submitted.getCompanyName());
        inquiry.setPhone(submitted.getPhone());
        inquiry.setEmail(submitted.getEmail());
        inquiry.setFacilityType(submitted.getFacilityType());
        inquiry.setServicesRequired(submitted.getServicesRequired() != null
                ? new ArrayList<>(submitted.getServicesRequired()) : new ArrayList<>());
        inquiry.setEstimatedScale(submitted.getEstimatedScale());
        inquiry.setSiteLocation(submitted.getSiteLocation());
        inquiry.setMessage(submitted.getMessage());
        inquiry.setStatus(Inquiry.Status.NEW);
        inquiry.setCreatedAt(LocalDateTime.now());
        return inquiryRepository.save(inquiry);
    }

    public List<Inquiry> getAllInquiries() {
        return inquiryRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    public Inquiry updateStatus(UUID id, Inquiry.Status newStatus) {
        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inquiry not found: " + id));
        inquiry.setStatus(newStatus);
        return inquiryRepository.save(inquiry);
    }

    public long countByStatus(Inquiry.Status status) {
        return inquiryRepository.findAll().stream()
                .filter(i -> i.getStatus() == status)
                .count();
    }

    public long countTotal() {
        return inquiryRepository.count();
    }

    public Inquiry getById(UUID id) {
        return inquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inquiry not found: " + id));
    }

    public void deleteInquiry(UUID id) {
        if (!inquiryRepository.existsById(id)) {
            throw new RuntimeException("Inquiry not found: " + id);
        }
        inquiryRepository.deleteById(id);
    }
}
