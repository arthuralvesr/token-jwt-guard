import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

interface CategoriaApi {
  id: number;
  name: string;
  image: string;
}

export interface Categoria {
  id: number;
  nome: string;
  imagem: string;
}

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private readonly http = inject(HttpClient);

  listarCategorias(): Observable<Categoria[]> {
    return this.http
      .get<CategoriaApi[]>(`${environment.apiBaseUrl}/categories`)
      .pipe(map((categorias) => categorias.map((categoria) => this.converterCategoria(categoria))));
  }

  buscarCategoria(id: number): Observable<Categoria> {
    return this.http
      .get<CategoriaApi>(`${environment.apiBaseUrl}/categories/${id}`)
      .pipe(map((categoria) => this.converterCategoria(categoria)));
  }

  private converterCategoria(categoria: CategoriaApi): Categoria {
    return {
      id: categoria.id,
      nome: categoria.name,
      imagem: categoria.image
    };
  }
}
