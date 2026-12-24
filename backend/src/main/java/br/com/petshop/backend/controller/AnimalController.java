package br.com.petshop.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import br.com.petshop.backend.model.Animal;
import br.com.petshop.backend.service.AnimalService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/animais")
@CrossOrigin(origins = "http://localhost:4200")
public class AnimalController {

	private final AnimalService service;

	public AnimalController(AnimalService service) {
		super();
		this.service = service;
	}
	
	@PostMapping
	public Animal cadastrar(@Valid @RequestBody Animal animal) {
		return service.salvar(animal);
	}
	
	@GetMapping
	public List<Animal> listar() {
		return service.listarTodos();
	}
	
	@GetMapping("/{id}")
	public Animal buscar(@PathVariable Long id) {
		return service.buscarPorId(id);
	}
	
	@PutMapping("/{id}")
	public Animal atualizar(@PathVariable Long id, @RequestBody Animal dados) {
		return service.atualizar(id, dados);
	}
	
	@DeleteMapping("/{id}")
	public void excluir(@PathVariable Long id) {
		service.excluir(id);
	}
}
