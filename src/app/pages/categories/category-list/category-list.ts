import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Categoria, CategoriaService } from '../../../service/category-service';

@Component({
  selector: 'app-category-list',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './category-list.html'
})
export class CategoryList implements OnInit {
  private readonly categoriaService = inject(CategoriaService);
  private readonly fb = inject(FormBuilder);

  categorias: Categoria[] = [];
  categoriasVisiveis: Categoria[] = [];
  carregando = false;
  mensagemErro = '';
  mensagemSucesso = '';

  filtros = this.fb.group({
    nome: ['']
  });

  ngOnInit(): void {
    this.carregarCategorias();
  }

  carregarCategorias(): void {
    this.carregando = true;
    this.mensagemErro = '';

    this.categoriaService
      .listarCategorias()
      .pipe(finalize(() => (this.carregando = false)))
      .subscribe({
        next: (categorias) => {
          this.categorias = categorias;
          this.aplicarFiltros();
        },
        error: () => (this.mensagemErro = 'Nao foi possivel carregar as categorias.')
      });
  }

  aplicarFiltros(): void {
    const termo = this.filtros.controls.nome.value?.toLowerCase().trim() || '';
    this.categoriasVisiveis = this.categorias.filter((categoria) =>
      categoria.nome.toLowerCase().includes(termo)
    );
  }

  excluirCategoria(categoria: Categoria): void {
    const confirmado = confirm(`Deseja remover visualmente a categoria ${categoria.nome}?`);
    if (!confirmado) {
      return;
    }

    this.categorias = this.categorias.filter((item) => item.id !== categoria.id);
    this.aplicarFiltros();
    this.mensagemSucesso = 'Registro excluido com sucesso - simulacao.';
  }
}
