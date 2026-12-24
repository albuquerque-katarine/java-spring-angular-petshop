
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Animal {
  id?: number;
  nome: string;
  especie: string;
  raca: string;
  idade: number | null;
  nomeTutor: string;
  telefone: string;
}

@Injectable({
  providedIn: 'root'
})
export class AnimalService {

  private apiURL = 'http://localhost:8080/animais';

  constructor(private http: HttpClient) {}

  listar(): Observable<Animal[]> {
    return this.http.get<Animal[]>(this.apiURL);
  }

  cadastrar(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(this.apiURL, animal);
  }

  atualizar(id: number, animal: Animal): Observable<Animal> {
    return this.http.put<Animal>(
      `${this.apiURL}/${id}`,
      animal
    );
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiURL}/${id}`
    );
  }
}
