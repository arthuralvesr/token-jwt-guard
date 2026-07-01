import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Categoria } from './category-service';

interface ProdutoApi {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: {
    id: number;
    name: string;
    image: string;
  };
}

export interface Produto {
  id: number;
  titulo: string;
  preco: number;
  descricao: string;
  imagens: string[];
  categoria: Categoria;
}

export interface ConsultaProduto {
  titulo?: string;
  categoriaId?: number;
  precoMinimo?: number;
  precoMaximo?: number;
}

@Injectable({ providedIn: 'root' })
export class ProdutoService {
  private readonly http = inject(HttpClient);

  listarProdutos(consulta: ConsultaProduto = {}): Observable<Produto[]> {
    let params = new HttpParams().set('offset', 0).set('limit', 20);

    if (consulta.titulo) {
      params = params.set('title', consulta.titulo);
    }

    if (consulta.categoriaId) {
      params = params.set('categoryId', consulta.categoriaId);
    }

    if (consulta.precoMinimo !== undefined && consulta.precoMinimo !== null) {
      params = params.set('price_min', consulta.precoMinimo);
    }

    if (consulta.precoMaximo !== undefined && consulta.precoMaximo !== null) {
      params = params.set('price_max', consulta.precoMaximo);
    }

    return this.http
      .get<ProdutoApi[]>(`${environment.apiBaseUrl}/products`, { params })
      .pipe(map((produtos) => produtos.map((produto) => this.converterProduto(produto))));
  }

  buscarProduto(id: number): Observable<Produto> {
    return this.http
      .get<ProdutoApi>(`${environment.apiBaseUrl}/products/${id}`)
      .pipe(map((produto) => this.converterProduto(produto)));
  }

  private converterProduto(produto: ProdutoApi): Produto {
    return {
      id: produto.id,
      titulo: produto.title,
      preco: produto.price,
      descricao: produto.description,
      imagens: produto.images,
      categoria: {
        id: produto.category.id,
        nome: produto.category.name,
        imagem: produto.category.image
      }
    };
  }
}
