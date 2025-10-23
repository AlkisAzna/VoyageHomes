package com.rentalapp.entity;

import java.time.LocalDateTime;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

import com.fasterxml.jackson.annotation.JsonIgnore;

import lombok.Data;

@Data
@Entity
@Table(name = "propertymessage")
public class PropertyMessages {
	
	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	private Long id;
	
	@ManyToOne
    @JoinColumn(name = "fromuserid")
	private User from;
	
	@ManyToOne
    @JoinColumn(name = "touserid")
	private User to;
	
	private LocalDateTime createdAt;
	
	@Column(length = 1000)
	private String message;
	
	@OneToOne(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
	@JoinColumn(name = "propertyId", referencedColumnName = "id")
	@JsonIgnore
	private Property property;
	
	 
	private String conversationId;
}
