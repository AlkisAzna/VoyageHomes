package com.rentalapp.entity;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import com.fasterxml.jackson.annotation.JsonIgnore;

import lombok.Data;

@Data
@Entity
@Table(name = "propertySlot")
public class PropertySlots {
	@Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
	 
	private LocalDate date;
	
	
	@ManyToOne
	@JoinColumn(name = "propertyId")
	@JsonIgnore
	private Property property;
	
	private String status;
	
	@ManyToOne
	@JoinColumn(name = "reservationId")
	@JsonIgnore
	private PropertyReservation propertyReservation;
	 
}
