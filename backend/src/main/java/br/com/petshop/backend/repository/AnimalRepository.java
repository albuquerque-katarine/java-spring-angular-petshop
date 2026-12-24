package br.com.petshop.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.petshop.backend.model.Animal;

public interface AnimalRepository extends JpaRepository<Animal, Long> {
	//
}
