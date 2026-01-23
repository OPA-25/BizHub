package com.saas.saasBM;

import org.springframework.boot.SpringApplication;

public class TestSaasBmApplication {

	public static void main(String[] args) {
		SpringApplication.from(SaasBmApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
