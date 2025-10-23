package com.rentalapp.model;

import jakarta.validation.constraints.Email;

public class RequestConfirmPassword {
	
	@Email
	private String Email;

	public String getEmail() {
		return Email;
	}

	public void setEmail(String email) {
		Email = email;
	}
	
	
}
