import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Animal, AnimalService } from '../services/animal.service';

@Component({
  selector: 'app-animais',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './animais.html',
  styleUrl: './animais.css',
})
export class Animais implements OnInit {

  animais: Animal[] = [];

  animal: Animal = this.novoAnimal();

  constructor(private service: AnimalService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.listar();
  }

  novoAnimal(): Animal {
    return {
      nome: '',
      especie: '',
      raca: '',
      idade: null,
      nomeTutor: '',
      telefone: '',
    };
  }

  listar(): void {
    this.service.listar().subscribe({
      next: (dados) => {
        this.animais = dados;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao listar animas.', erro);
        this.cdr.detectChanges();
      }
    });
  }


  salvar(): void {

    if (
      !this.animal.nome.trim() ||
      !this.animal.especie.trim() ||
      !this.animal.nomeTutor.trim()
    ) {
      alert('Preencha os campos obrigatórios.');
      return;
    }

    if (this.animal.id) {

      this.service.atualizar(this.animal.id, this.animal).subscribe({

        next: () => {
          alert('Animal atualizado com sucesso!');

          this.limpar();
          this.listar();
        },

        error: (erro) => {
          console.error('Erro Angular:', erro);
          alert('Erro ao atualizar animal.');
        }

      });

    }
    else {

      this.service.cadastrar(this.animal).subscribe({

        next: () => {
          alert('Animal cadastrado com sucesso!');

          this.limpar();
          this.listar();
        },

        error: (erro) => {
          console.error('Erro Angular:', erro);
          alert('Erro ao cadastrar animal.');
        }

      });
    }
  }



  editar(item: Animal): void {
    this.animal = {
      ...item
    };
    this.cdr.detectChanges();
  }

  excluir(id?: number): void {
    if (!id) {
      return;
    }

    const confirmar = confirm('Deseja realmente excluir este animal?');

    if (confirmar) {
      this.service.excluir(id).subscribe({
        next: () => {
          alert('Animal excluído com sucesso!');
          this.listar();
          this.cdr.detectChanges();
        },
        error: (erro) => {
          console.error('Erro ao excluir animal.', erro);
          alert('Erro ao excluir animal.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  limpar(): void {
    this.animal = this.novoAnimal();
  }
}
