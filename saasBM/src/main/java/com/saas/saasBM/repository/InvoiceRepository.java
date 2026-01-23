package com.saas.saasBM.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.saas.saasBM.entity.Invoice;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
}
