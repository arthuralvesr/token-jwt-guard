import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Categoria, CategoriaService } from '../../../service/category-service';
import { Produto, ProdutoService } from '../../../service/product-service';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, CurrencyPipe],
  templateUrl: './product-list.html'
})
export class ProductList implements OnInit {
  private readonly produtoService = inject(ProdutoService);
  private readonly categoriaService = inject(CategoriaService);
  private readonly fb = inject(FormBuilder);

  produtos: Produto[] = [];
  categorias: Categoria[] = [];
  carregando = false;
  mensagemErro = '';
  mensagemSucesso = '';

  filtros = this.fb.group({
    titulo: [''],
    categoriaId: [''],
    precoMinimo: [''],
    precoMaximo: ['']
  });

  ngOnInit(): void {
    this.carregarCategorias();
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    const dados = this.filtros.getRawValue();
    this.carregando = true;
    this.mensagemErro = '';

    this.produtoService
      .listarProdutos({
        titulo: dados.titulo?.trim() || undefined,
        categoriaId: dados.categoriaId ? Number(dados.categoriaId) : undefined,
        precoMinimo: dados.precoMinimo ? Number(dados.precoMinimo) : undefined,
        precoMaximo: dados.precoMaximo ? Number(dados.precoMaximo) : undefined
      })
      .pipe(finalize(() => (this.carregando = false)))
      .subscribe({
        next: (produtos) => (this.produtos = produtos),
        error: () => (this.mensagemErro = 'Nao foi possivel carregar os produtos.')
      });
  }

  carregarCategorias(): void {
    this.categoriaService.listarCategorias().subscribe({
      next: (categorias) => (this.categorias = categorias),
      error: () => (this.categorias = [])
    });
  }

  limparFiltros(): void {
    this.filtros.reset({ titulo: '', categoriaId: '', precoMinimo: '', precoMaximo: '' });
    this.carregarProdutos();
  }

  excluirProduto(produto: Produto): void {
    const confirmado = confirm(`Deseja remover visualmente o produto ${produto.titulo}?`);
    if (!confirmado) {
      return;
    }

    this.produtos = this.produtos.filter((item) => item.id !== produto.id);
    this.mensagemSucesso = 'Registro excluido com sucesso - simulacao.';
  }

  identificarPorId(_: number, produto: Produto): number {
    return produto.id;
  }

  imagemDoProduto(produto: Produto): string {
    return produto.imagens?.[0] || 'https://placehold.co/120x120?text=Produto';
  }
}
