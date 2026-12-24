package br.com.petshop.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.com.petshop.backend.model.Animal;
import br.com.petshop.backend.repository.AnimalRepository;

@Service
public class AnimalService {

	private final AnimalRepository repository;

	public AnimalService(AnimalRepository repository) {
		this.repository = repository;
	}
	
	public Animal salvar(Animal animal) {
		return repository.save(animal);
	}
	
	public List<Animal> listarTodos() {
		return repository.findAll();
	}
	
	public Animal buscarPorId(Long id) {
		return repository.findById(id)
				.orElseThrow(() -> 
				new RuntimeException("Animal não encontrado."));				
	}
	
	public Animal atualizar(Long id, Animal dados) {
		Animal animal = buscarPorId(id);
		
		animal.setNome(dados.getNome());
		animal.setEspecie(dados.getEspecie());
		animal.setRaca(dados.getRaca());
		animal.setIdade(dados.getIdade());
		animal.setNomeTutor(dados.getNomeTutor());
		animal.setTelefone(dados.getTelefone());
		
		return repository.save(animal);
	}
	
	public void excluir(Long id) {
		Animal animal = buscarPorId(id);
		
		repository.delete(animal);
	}
}
