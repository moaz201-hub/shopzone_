import { Component, ChangeDetectionStrategy, signal, computed, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
<div class="min-h-screen flex flex-col bg-gray-50 text-gray-800 font-sans">

  @if (toastMsg()) {
    <div class="fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg text-sm font-medium flex items-center gap-2 transition-all"
      [class]="toastType() === 'err' ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white'">
      <span>{{ toastMsg() }}</span>
      <button type="button" (click)="toastMsg.set('')" class="ml-2 opacity-80 hover:opacity-100 font-bold">✕</button>
    </div>
  }

  <header class="bg-white border-b border-gray-200 sticky top-0 z-40">
    <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
      <div class="flex items-center gap-6">
        <button type="button" (click)="go('home')" class="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-gray-900">
          <span class="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg></span>
          <span>Shop<span class="text-emerald-600">Zone</span></span>
        </button>

        <nav class="hidden md:flex items-center gap-1 text-sm font-medium">
          <button type="button" (click)="go('home')" [class]="pg() === 'home' ? 'px-3 py-2 rounded-md text-emerald-700 bg-emerald-50' : 'px-3 py-2 rounded-md text-gray-600 hover:text-emerald-600'">Home</button>
          <button type="button" (click)="go('products')" [class]="pg() === 'products' ? 'px-3 py-2 rounded-md text-emerald-700 bg-emerald-50' : 'px-3 py-2 rounded-md text-gray-600 hover:text-emerald-600'">Products</button>
          <button type="button" (click)="go('categories')" [class]="pg() === 'categories' ? 'px-3 py-2 rounded-md text-emerald-700 bg-emerald-50' : 'px-3 py-2 rounded-md text-gray-600 hover:text-emerald-600'">Categories</button>
          <button type="button" (click)="go('brands')" [class]="pg() === 'brands' ? 'px-3 py-2 rounded-md text-emerald-700 bg-emerald-50' : 'px-3 py-2 rounded-md text-gray-600 hover:text-emerald-600'">Brands</button>
          @if (tok()) {
            <button type="button" (click)="go('orders')" [class]="pg() === 'orders' ? 'px-3 py-2 rounded-md text-emerald-700 bg-emerald-50' : 'px-3 py-2 rounded-md text-gray-600 hover:text-emerald-600'">Orders</button>
          }
        </nav>
      </div>


      <div class="flex items-center gap-2">
        @if (tok()) {
          <button type="button" (click)="go('wishlist')" class="relative p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-red-500" title="Wishlist">
            <span class="text-lg">♥</span>
            @if (wishIds().length > 0) {
              <span class="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">{{ wishIds().length }}</span>
            }
          </button>

          <button type="button" (click)="go('cart')" class="relative p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-emerald-600" title="Cart">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
            @if (cartCount() > 0) {
              <span class="absolute -top-0.5 -right-0.5 bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">{{ cartCount() }}</span>
            }
          </button>

          <button type="button" (click)="go('change-password')" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-700">
            <span>👤 {{ usrName() || 'Account' }}</span>
          </button>

          <button type="button" (click)="logout()" class="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 border border-red-200">Logout</button>
        } @else {
          <button type="button" (click)="go('login')" class="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">Login</button>
          <button type="button" (click)="go('register')" class="px-3 py-1.5 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700">Register</button>
        }

        <button type="button" (click)="navOpen.set(!navOpen())" class="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100">☰</button>
      </div>
    </div>

    @if (navOpen()) {
      <div class="md:hidden border-t border-gray-100 px-4 py-2 bg-white flex flex-col gap-1 text-sm">
        <button type="button" (click)="go('home')" class="text-left px-3 py-2 rounded hover:bg-gray-50">Home</button>
        <button type="button" (click)="go('products')" class="text-left px-3 py-2 rounded hover:bg-gray-50">Products</button>
        <button type="button" (click)="go('categories')" class="text-left px-3 py-2 rounded hover:bg-gray-50">Categories</button>
        <button type="button" (click)="go('brands')" class="text-left px-3 py-2 rounded hover:bg-gray-50">Brands</button>
        @if (tok()) {
          <button type="button" (click)="go('orders')" class="text-left px-3 py-2 rounded hover:bg-gray-50">Orders</button>
          <button type="button" (click)="go('change-password')" class="text-left px-3 py-2 rounded hover:bg-gray-50">Account & Password</button>
        }
      </div>
    }
  </header>

  <main class="flex-1 max-w-7xl w-full mx-auto px-4 py-6">

    @if (loading()) {
      <div class="flex items-center justify-center py-20">
        <div class="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
      </div>
    } @else {

      @if (pg() === 'home') {
        <section class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
          <div class="lg:col-span-2 relative rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-500 text-white p-8 md:p-12 flex flex-col justify-between min-h-[280px] shadow-sm">
            <div>
              <span class="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-semibold uppercase tracking-wider mb-4">New Season Collection</span>
              <h1 class="text-3xl md:text-4xl font-extrabold leading-tight mb-3">Fresh Deals Delivered<br>Right To Your Door</h1>
              <p class="text-emerald-50 text-sm md:text-base max-w-md mb-6">Explore electronics, fashion, and everyday essentials from top brands with fast cash or online checkout.</p>
            </div>
            <div class="flex flex-wrap gap-3">
              <button type="button" (click)="go('products')" class="px-5 py-2.5 rounded-xl bg-white text-emerald-700 font-semibold text-sm hover:bg-emerald-50 transition">Shop All Products →</button>
              <button type="button" (click)="go('categories')" class="px-5 py-2.5 rounded-xl bg-emerald-800/40 text-white border border-white/30 font-semibold text-sm hover:bg-emerald-800/60 transition">Browse Categories</button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div (click)="go('categories')" class="cursor-pointer rounded-2xl bg-amber-50 border border-amber-100 p-6 flex flex-col justify-between hover:shadow-md transition">
              <div>
                <span class="text-xs font-bold uppercase text-amber-700">Trending Now</span>
                <h2 class="text-xl font-bold text-gray-900 mt-1">Top Categories</h2>
                <p class="text-xs text-gray-600 mt-1">Discover curated collections across {{ cats().length }} categories.</p>
              </div>
              <span class="text-sm font-semibold text-amber-700 mt-4">Explore →</span>
            </div>
            <div (click)="go('brands')" class="cursor-pointer rounded-2xl bg-sky-50 border border-sky-100 p-6 flex flex-col justify-between hover:shadow-md transition">
              <div>
                <span class="text-xs font-bold uppercase text-sky-700">Official Stores</span>
                <h2 class="text-xl font-bold text-gray-900 mt-1">Featured Brands</h2>
                <p class="text-xs text-gray-600 mt-1">Shop authentic items from {{ brnds().length }} partner brands.</p>
              </div>
              <span class="text-sm font-semibold text-sky-700 mt-4">View Brands →</span>
            </div>
          </div>
        </section>

        <section class="mb-10">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-bold text-gray-900">Shop Popular Categories</h2>
            <button type="button" (click)="go('categories')" class="text-sm font-semibold text-emerald-600 hover:underline">See All</button>
          </div>
          <div class="flex gap-4 overflow-x-auto pb-3">
            @for (c of cats(); track c._id) {
              <div (click)="openCat(c._id)" class="min-w-[140px] max-w-[140px] bg-white rounded-xl border border-gray-200 p-3 text-center cursor-pointer hover:border-emerald-500 hover:shadow-sm transition shrink-0">
                <img [src]="c.image" [alt]="c.name" class="w-full h-24 object-cover rounded-lg mb-2" />
                <p class="text-xs font-semibold text-gray-800 truncate">{{ c.name }}</p>
              </div>
            }
          </div>
        </section>

        <section class="mb-10">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h2 class="text-xl font-bold text-gray-900">Featured Products</h2>
            <div class="flex items-center gap-2">
              <input type="text" [value]="q()" (input)="q.set($any($event.target).value)" placeholder="Search products..."
                class="px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500 w-56" />
              <button type="button" (click)="go('products')" class="text-sm font-semibold text-emerald-600 hover:underline">View All</button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            @for (p of homeProds(); track p._id) {
              <div class="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition group">
                <div class="relative cursor-pointer p-3 bg-white" (click)="openProd(p._id)">
                  <img [src]="p.imageCover" [alt]="p.title" class="w-full h-44 object-contain group-hover:scale-105 transition" />
                  @if (p.priceAfterDiscount) {
                    <span class="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">SALE</span>
                  }
                </div>
                <div class="p-3 flex-1 flex flex-col justify-between">
                  <div>
                    <span class="text-[11px] font-medium text-emerald-600">{{ p.category?.name }}</span>
                    <h3 (click)="openProd(p._id)" class="text-sm font-semibold text-gray-900 truncate cursor-pointer hover:text-emerald-600">{{ p.title }}</h3>
                  </div>
                  <div class="mt-2">
                    <div class="flex items-center justify-between text-xs mb-2">
                      <div>
                        @if (p.priceAfterDiscount) {
                          <span class="font-bold text-gray-900">{{ p.priceAfterDiscount }} EGP</span>
                          <span class="line-through text-gray-400 ml-1">{{ p.price }}</span>
                        } @else {
                          <span class="font-bold text-gray-900">{{ p.price }} EGP</span>
                        }
                      </div>
                      <span class="text-amber-500 font-semibold">★ {{ p.ratingsAverage }}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <button type="button" (click)="addToCart(p._id)" [disabled]="busyId() === p._id"
                        class="flex-1 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 disabled:opacity-50">
                        {{ busyId() === p._id ? '...' : '+ Add' }}
                      </button>
                      <button type="button" (click)="toggleWish(p._id)"
                        [class]="isWished(p._id) ? 'p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-500 text-sm' : 'p-1.5 rounded-lg border border-gray-200 text-gray-400 hover:text-red-500 text-sm'">
                        ♥
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>
        </section>

        <section>
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-bold text-gray-900">Popular Brands</h2>
            <button type="button" (click)="go('brands')" class="text-sm font-semibold text-emerald-600 hover:underline">All Brands</button>
          </div>
          <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            @for (b of brnds().slice(0, 6); track b._id) {
              <div (click)="openBrnd(b._id)" class="bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-center cursor-pointer hover:border-emerald-500 transition">
                <img [src]="b.image" [alt]="b.name" class="h-14 object-contain" />
              </div>
            }
          </div>
        </section>
      }

      @if (pg() === 'products') {
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">All Products</h1>
            <p class="text-sm text-gray-500">Showing {{ filteredProds().length }} items</p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <input type="text" [value]="q()" (input)="q.set($any($event.target).value)" placeholder="Search keyword..."
              class="px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500" />

            <select [value]="selCat()" (change)="selCat.set($any($event.target).value); loadProds(1)"
              class="px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg">
              <option value="">All Categories</option>
              @for (c of cats(); track c._id) {
                <option [value]="c._id">{{ c.name }}</option>
              }
            </select>

            <select [value]="selBr()" (change)="selBr.set($any($event.target).value); loadProds(1)"
              class="px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg">
              <option value="">All Brands</option>
              @for (b of brnds(); track b._id) {
                <option [value]="b._id">{{ b.name }}</option>
              }
            </select>

            <select [value]="srt()" (change)="srt.set($any($event.target).value); loadProds(1)"
              class="px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg">
              <option value="">Default Sort</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
              <option value="-ratingsAverage">Top Rated</option>
              <option value="-sold">Best Selling</option>
            </select>
          </div>
        </div>

        @if (filteredProds().length === 0) {
          <div class="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-500">
            No products matched your filters.
            <button type="button" (click)="resetFilters()" class="ml-2 text-emerald-600 font-semibold underline">Reset</button>
          </div>
        } @else {
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            @for (p of filteredProds(); track p._id) {
              <div class="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition">
                <div class="relative cursor-pointer p-3" (click)="openProd(p._id)">
                  <img [src]="p.imageCover" [alt]="p.title" class="w-full h-44 object-contain" />
                  @if (p.priceAfterDiscount) {
                    <span class="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">SALE</span>
                  }
                </div>
                <div class="p-3 flex-1 flex flex-col justify-between">
                  <div>
                    <span class="text-[11px] font-medium text-emerald-600">{{ p.category?.name }}</span>
                    <h3 (click)="openProd(p._id)" class="text-sm font-semibold text-gray-900 truncate cursor-pointer hover:text-emerald-600">{{ p.title }}</h3>
                  </div>
                  <div class="mt-2">
                    <div class="flex items-center justify-between text-xs mb-2">
                      <span class="font-bold text-gray-900">{{ p.priceAfterDiscount || p.price }} EGP</span>
                      <span class="text-amber-500 font-semibold">★ {{ p.ratingsAverage }}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <button type="button" (click)="addToCart(p._id)" [disabled]="busyId() === p._id"
                        class="flex-1 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 disabled:opacity-50">
                        {{ busyId() === p._id ? '...' : '+ Add' }}
                      </button>
                      <button type="button" (click)="toggleWish(p._id)"
                        [class]="isWished(p._id) ? 'p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-500 text-sm' : 'p-1.5 rounded-lg border border-gray-200 text-gray-400 hover:text-red-500 text-sm'">
                        ♥
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>

          <div class="flex justify-center items-center gap-2 mt-8">
            <button type="button" (click)="loadProds(curPage() - 1)" [disabled]="curPage() <= 1"
              class="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-sm disabled:opacity-40">Prev</button>
            <span class="text-sm font-medium px-3">Page {{ curPage() }} of {{ totalPages() }}</span>
            <button type="button" (click)="loadProds(curPage() + 1)" [disabled]="curPage() >= totalPages()"
              class="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-sm disabled:opacity-40">Next</button>
          </div>
        }
      }

      @if (pg() === 'product-details' && pDet()) {
        <button type="button" (click)="go('products')" class="mb-4 text-sm font-medium text-emerald-600 hover:underline">← Back to Products</button>
        <div class="bg-white rounded-2xl border border-gray-200 p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div class="border border-gray-100 rounded-xl p-4 flex items-center justify-center bg-white mb-3">
              <img [src]="activeImg() || pDet().imageCover" [alt]="pDet().title" class="max-h-96 object-contain" />
            </div>
            @if (pDet().images?.length) {
              <div class="flex gap-2 overflow-x-auto pb-1">
                @for (im of pDet().images; track im) {
                  <img [src]="im" (click)="activeImg.set(im)"
                    [class]="activeImg() === im ? 'w-16 h-16 object-cover rounded-lg border-2 border-emerald-600 cursor-pointer' : 'w-16 h-16 object-cover rounded-lg border border-gray-200 cursor-pointer'" />
                }
              </div>
            }
          </div>

          <div class="flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-2 mb-2">
                <button type="button" (click)="openCat(pDet().category?._id)" class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">{{ pDet().category?.name }}</button>
                @if (pDet().brand) {
                  <button type="button" (click)="openBrnd(pDet().brand?._id)" class="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold">{{ pDet().brand?.name }}</button>
                }
              </div>
              <h1 class="text-2xl font-bold text-gray-900 mb-3">{{ pDet().title }}</h1>
              <p class="text-sm text-gray-600 leading-relaxed mb-4">{{ pDet().description }}</p>

              <div class="flex items-center gap-4 text-sm mb-6">
                <span class="text-amber-500 font-bold">★ {{ pDet().ratingsAverage }} ({{ pDet().ratingsQuantity }} reviews)</span>
                <span class="text-gray-400">|</span>
                <span class="text-gray-600">Sold: {{ pDet().sold }}</span>
                <span class="text-gray-400">|</span>
                <span class="text-emerald-700 font-medium">In Stock: {{ pDet().quantity }}</span>
              </div>

              <div class="mb-6">
                @if (pDet().priceAfterDiscount) {
                  <span class="text-3xl font-extrabold text-gray-900">{{ pDet().priceAfterDiscount }} EGP</span>
                  <span class="text-lg line-through text-gray-400 ml-2">{{ pDet().price }} EGP</span>
                } @else {
                  <span class="text-3xl font-extrabold text-gray-900">{{ pDet().price }} EGP</span>
                }
              </div>
            </div>

            <div class="flex items-center gap-3">
              <button type="button" (click)="addToCart(pDet()._id)" [disabled]="busyId() === pDet()._id"
                class="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition disabled:opacity-50">
                {{ busyId() === pDet()._id ? 'Adding...' : '+ Add to Cart' }}
              </button>
              <button type="button" (click)="toggleWish(pDet()._id)"
                [class]="isWished(pDet()._id) ? 'px-5 py-3 rounded-xl border border-red-300 bg-red-50 text-red-600 font-semibold' : 'px-5 py-3 rounded-xl border border-gray-300 text-gray-700 hover:border-red-400 hover:text-red-500 font-semibold'">
                {{ isWished(pDet()._id) ? '♥ Wishlisted' : '♡ Wishlist' }}
              </button>
            </div>
          </div>
        </div>
      }

      @if (pg() === 'categories') {
        <h1 class="text-2xl font-bold text-gray-900 mb-6">All Categories</h1>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          @for (c of cats(); track c._id) {
            <div (click)="openCat(c._id)" class="bg-white rounded-xl border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md hover:border-emerald-500 transition">
              <img [src]="c.image" [alt]="c.name" class="w-full h-56 object-cover" />
              <div class="p-4 text-center">
                <h3 class="font-bold text-emerald-700">{{ c.name }}</h3>
              </div>
            </div>
          }
        </div>
      }

      @if (pg() === 'category-details' && cDet()) {
        <button type="button" (click)="go('categories')" class="mb-4 text-sm font-medium text-emerald-600 hover:underline">← All Categories</button>
        <div class="bg-white rounded-2xl border border-gray-200 p-6 mb-6 flex flex-col sm:flex-row items-center gap-6">
          <img [src]="cDet().image" [alt]="cDet().name" class="w-28 h-28 object-cover rounded-xl border border-gray-100" />
          <div>
            <h1 class="text-2xl font-bold text-gray-900">{{ cDet().name }}</h1>
            <p class="text-sm text-gray-500 mt-1">{{ subCats().length }} subcategories • {{ catProds().length }} products found</p>
            @if (subCats().length > 0) {
              <div class="flex flex-wrap gap-2 mt-3">
                @for (sc of subCats(); track sc._id) {
                  <span class="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">{{ sc.name }}</span>
                }
              </div>
            }
          </div>
        </div>

        @if (catProds().length === 0) {
          <div class="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-500">No products in this category yet.</div>
        } @else {
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            @for (p of catProds(); track p._id) {
              <div class="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition">
                <div class="p-3 cursor-pointer" (click)="openProd(p._id)">
                  <img [src]="p.imageCover" [alt]="p.title" class="w-full h-44 object-contain" />
                </div>
                <div class="p-3 flex-1 flex flex-col justify-between">
                  <h3 (click)="openProd(p._id)" class="text-sm font-semibold text-gray-900 truncate cursor-pointer">{{ p.title }}</h3>
                  <div class="mt-2 flex items-center justify-between text-xs mb-2">
                    <span class="font-bold">{{ p.priceAfterDiscount || p.price }} EGP</span>
                    <span class="text-amber-500">★ {{ p.ratingsAverage }}</span>
                  </div>
                  <div class="flex gap-2">
                    <button type="button" (click)="addToCart(p._id)" class="flex-1 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold">+ Add</button>
                    <button type="button" (click)="toggleWish(p._id)" [class]="isWished(p._id) ? 'p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-500 text-sm' : 'p-1.5 rounded-lg border border-gray-200 text-gray-400 text-sm'">♥</button>
                  </div>
                </div>
              </div>
            }
          </div>
        }
      }

      @if (pg() === 'brands') {
        <h1 class="text-2xl font-bold text-gray-900 mb-6">All Brands</h1>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          @for (b of brnds(); track b._id) {
            <div (click)="openBrnd(b._id)" class="bg-white rounded-xl border border-gray-200 p-4 text-center cursor-pointer hover:shadow-md hover:border-emerald-500 transition">
              <img [src]="b.image" [alt]="b.name" class="w-full h-32 object-contain mb-2" />
              <h3 class="font-semibold text-gray-800 text-sm">{{ b.name }}</h3>
            </div>
          }
        </div>
      }

      @if (pg() === 'brand-details' && bDet()) {
        <button type="button" (click)="go('brands')" class="mb-4 text-sm font-medium text-emerald-600 hover:underline">← All Brands</button>
        <div class="bg-white rounded-2xl border border-gray-200 p-6 mb-6 flex items-center gap-6">
          <img [src]="bDet().image" [alt]="bDet().name" class="w-28 h-20 object-contain rounded-lg border border-gray-100 p-2" />
          <div>
            <h1 class="text-2xl font-bold text-gray-900">{{ bDet().name }}</h1>
            <p class="text-sm text-gray-500">{{ brndProds().length }} products available</p>
          </div>
        </div>

        @if (brndProds().length === 0) {
          <div class="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-500">No products found for this brand.</div>
        } @else {
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            @for (p of brndProds(); track p._id) {
              <div class="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition">
                <div class="p-3 cursor-pointer" (click)="openProd(p._id)">
                  <img [src]="p.imageCover" [alt]="p.title" class="w-full h-44 object-contain" />
                </div>
                <div class="p-3 flex-1 flex flex-col justify-between">
                  <h3 (click)="openProd(p._id)" class="text-sm font-semibold text-gray-900 truncate cursor-pointer">{{ p.title }}</h3>
                  <div class="mt-2 flex items-center justify-between text-xs mb-2">
                    <span class="font-bold">{{ p.priceAfterDiscount || p.price }} EGP</span>
                    <span class="text-amber-500">★ {{ p.ratingsAverage }}</span>
                  </div>
                  <div class="flex gap-2">
                    <button type="button" (click)="addToCart(p._id)" class="flex-1 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold">+ Add</button>
                    <button type="button" (click)="toggleWish(p._id)" [class]="isWished(p._id) ? 'p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-500 text-sm' : 'p-1.5 rounded-lg border border-gray-200 text-gray-400 text-sm'">♥</button>
                  </div>
                </div>
              </div>
            }
          </div>
        }
      }

      @if (pg() === 'cart') {
        <div class="flex items-center justify-between mb-6">
          <h1 class="text-2xl font-bold text-gray-900">Shopping Cart</h1>
          @if (crt()?.products?.length) {
            <button type="button" (click)="clearCart()" class="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 border border-red-200 hover:bg-red-50">Clear Cart</button>
          }
        </div>

        @if (!crt()?.products?.length) {
          <div class="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <p class="text-gray-500 mb-4">Your cart is empty.</p>
            <button type="button" (click)="go('products')" class="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold">Start Shopping</button>
          </div>
        } @else {
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2 space-y-3">
              @for (it of crt().products; track it.product._id) {
                <div class="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
                  <img [src]="it.product.imageCover" [alt]="it.product.title" class="w-20 h-20 object-contain rounded-lg border border-gray-100" />
                  <div class="flex-1 min-w-0">
                    <h3 (click)="openProd(it.product._id)" class="font-semibold text-gray-900 truncate cursor-pointer hover:text-emerald-600">{{ it.product.title }}</h3>
                    <p class="text-sm font-bold text-emerald-700 mt-1">{{ it.price }} EGP</p>
                    <button type="button" (click)="remCart(it.product._id)" class="text-xs text-red-500 hover:underline mt-1">Remove</button>
                  </div>
                  <div class="flex items-center gap-2">
                    <button type="button" (click)="updCart(it.product._id, it.count - 1)" class="w-8 h-8 rounded-lg border border-gray-300 font-bold hover:bg-gray-100">-</button>
                    <span class="w-6 text-center text-sm font-semibold">{{ it.count }}</span>
                    <button type="button" (click)="updCart(it.product._id, it.count + 1)" class="w-8 h-8 rounded-lg border border-gray-300 font-bold hover:bg-gray-100">+</button>
                  </div>
                </div>
              }
            </div>

            <div class="bg-white rounded-2xl border border-gray-200 p-6 h-fit">
              <h2 class="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
              <div class="flex justify-between text-sm text-gray-600 mb-2">
                <span>Items</span>
                <span>{{ cartCount() }}</span>
              </div>
              <div class="flex justify-between text-lg font-extrabold text-gray-900 border-t border-gray-100 pt-3 mb-6">
                <span>Total</span>
                <span class="text-emerald-600">{{ crt().totalCartPrice }} EGP</span>
              </div>
              <button type="button" (click)="go('checkout')" class="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition">Proceed to Checkout</button>
            </div>
          </div>
        }
      }

      @if (pg() === 'wishlist') {
        <h1 class="text-2xl font-bold text-gray-900 mb-6">My Wishlist</h1>
        @if (wishList().length === 0) {
          <div class="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <p class="text-gray-500 mb-4">No items in your wishlist yet.</p>
            <button type="button" (click)="go('products')" class="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold">Browse Products</button>
          </div>
        } @else {
          <div class="space-y-3">
            @for (w of wishList(); track w._id) {
              <div class="bg-white rounded-xl border border-gray-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div class="flex items-center gap-4">
                  <img [src]="w.imageCover" [alt]="w.title" class="w-20 h-20 object-contain rounded-lg border border-gray-100" />
                  <div>
                    <h3 (click)="openProd(w._id)" class="font-semibold text-gray-900 cursor-pointer hover:text-emerald-600">{{ w.title }}</h3>
                    <p class="text-sm font-bold text-emerald-700 mt-1">{{ w.priceAfterDiscount || w.price }} EGP</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" (click)="addToCart(w._id)" class="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700">+ Add to Cart</button>
                  <button type="button" (click)="remWish(w._id)" class="px-3 py-2 rounded-lg border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50">Remove</button>
                </div>
              </div>
            }
          </div>
        }
      }

      @if (pg() === 'checkout') {
        <div class="max-w-2xl mx-auto bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
          <h1 class="text-2xl font-bold text-gray-900 mb-6">Checkout & Shipping</h1>

          @if (addrs().length > 0) {
            <div class="mb-6">
              <p class="text-xs font-semibold uppercase text-gray-500 mb-2">Saved Addresses (Click to fill)</p>
              <div class="flex flex-wrap gap-2">
                @for (a of addrs(); track a._id) {
                  <button type="button" (click)="pickAddr(a)" class="px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-medium hover:bg-emerald-100">
                    {{ a.name }} - {{ a.city }}
                  </button>
                }
              </div>
            </div>
          }

          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Address Details</label>
              <input type="text" [value]="shipDtls()" (input)="shipDtls.set($any($event.target).value)" placeholder="Street, Building, Apt..."
                class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-emerald-500" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input type="tel" [value]="shipPh()" (input)="shipPh.set($any($event.target).value)" placeholder="010xxxxxxxx"
                  class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-emerald-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input type="text" [value]="shipCty()" (input)="shipCty.set($any($event.target).value)" placeholder="Cairo"
                  class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-emerald-500" />
              </div>
            </div>

            <div class="pt-2">
              <label class="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
              <div class="grid grid-cols-2 gap-3">
                <button type="button" (click)="payWay.set('cash')"
                  [class]="payWay() === 'cash' ? 'p-3 rounded-xl border-2 border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold text-sm' : 'p-3 rounded-xl border border-gray-200 text-gray-600 text-sm'">
                  💵 Cash on Delivery
                </button>
                <button type="button" (click)="payWay.set('online')"
                  [class]="payWay() === 'online' ? 'p-3 rounded-xl border-2 border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold text-sm' : 'p-3 rounded-xl border border-gray-200 text-gray-600 text-sm'">
                  💳 Online Payment (Stripe)
                </button>
              </div>
            </div>

            <button type="button" (click)="placeOrder()" [disabled]="btnBusy()"
              class="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition disabled:opacity-50 mt-4">
              {{ btnBusy() ? 'Processing...' : (payWay() === 'cash' ? 'Confirm Cash Order' : 'Pay Online Now') }}
            </button>

            @if (stripeUrl()) {
              <div class="p-4 rounded-xl bg-sky-50 border border-sky-200 text-sm text-sky-900 flex items-center justify-between">
                <span>Stripe session ready!</span>
                <a [href]="stripeUrl()" target="_blank" rel="noopener" class="px-4 py-1.5 rounded-lg bg-sky-600 text-white font-semibold text-xs">Open Payment Page ↗</a>
              </div>
            }
          </div>
        </div>
      }

      @if (pg() === 'orders') {
        <h1 class="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>
        @if (ords().length === 0) {
          <div class="bg-white rounded-2xl border border-gray-200 p-12 text-center text-gray-500">You have no orders yet.</div>
        } @else {
          <div class="space-y-4">
            @for (o of ords(); track o._id) {
              <div class="bg-white rounded-2xl border border-gray-200 p-5">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3 mb-4 text-sm">
                  <div>
                    <span class="font-bold text-gray-900">Order #{{ o.id || o._id }}</span>
                    <span class="text-gray-400 ml-2 text-xs">{{ o.createdAt?.slice(0, 10) }}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 uppercase">{{ o.paymentMethodType }}</span>
                    <span [class]="o.isPaid ? 'px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700' : 'px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700'">
                      {{ o.isPaid ? 'Paid' : 'Unpaid' }}
                    </span>
                    <span class="font-extrabold text-emerald-700 ml-2">{{ o.totalOrderPrice }} EGP</span>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  @for (ci of o.cartItems; track ci._id) {
                    <div class="flex items-center gap-3 p-2 rounded-lg bg-gray-50">
                      <img [src]="ci.product?.imageCover" [alt]="ci.product?.title" class="w-12 h-12 object-contain rounded" />
                      <div class="min-w-0">
                        <p class="text-xs font-semibold text-gray-800 truncate">{{ ci.product?.title }}</p>
                        <p class="text-xs text-gray-500">{{ ci.count }} × {{ ci.price }} EGP</p>
                      </div>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        }
      }

      @if (pg() === 'login') {
        <div class="max-w-md mx-auto bg-white rounded-2xl border border-gray-200 p-8">
          <h1 class="text-2xl font-bold text-gray-900 mb-6">Login Now</h1>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" [value]="em()" (input)="em.set($any($event.target).value)" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" [value]="pw()" (input)="pw.set($any($event.target).value)" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div class="flex items-center justify-between text-xs">
              <button type="button" (click)="go('forgot-password')" class="text-emerald-600 font-semibold hover:underline">Forgot Password?</button>
              <button type="button" (click)="go('register')" class="text-gray-600 hover:underline">Create Account</button>
            </div>
            <button type="button" (click)="doLogin()" [disabled]="btnBusy()" class="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:opacity-50">
              {{ btnBusy() ? 'Signing in...' : 'Login' }}
            </button>
          </div>
        </div>
      }

      @if (pg() === 'register') {
        <div class="max-w-md mx-auto bg-white rounded-2xl border border-gray-200 p-8">
          <h1 class="text-2xl font-bold text-gray-900 mb-6">Register Now</h1>
          <div class="space-y-3">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" [value]="nm()" (input)="nm.set($any($event.target).value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" [value]="em()" (input)="em.set($any($event.target).value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" [value]="pw()" (input)="pw.set($any($event.target).value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Re-Password</label>
              <input type="password" [value]="pw2()" (input)="pw2.set($any($event.target).value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input type="tel" [value]="ph()" (input)="ph.set($any($event.target).value)" placeholder="010xxxxxxxx" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <button type="button" (click)="doRegister()" [disabled]="btnBusy()" class="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:opacity-50 mt-2">
              {{ btnBusy() ? 'Creating...' : 'Register' }}
            </button>
          </div>
        </div>
      }

      @if (pg() === 'forgot-password') {
        <div class="max-w-md mx-auto bg-white rounded-2xl border border-gray-200 p-8">
          <h1 class="text-2xl font-bold text-gray-900 mb-2">Reset Password</h1>
          <p class="text-xs text-gray-500 mb-6">Step {{ fpStep() }} of 3</p>

          @if (fpStep() === 1) {
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Account Email</label>
                <input type="email" [value]="em()" (input)="em.set($any($event.target).value)" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm" />
              </div>
              <button type="button" (click)="sendReset()" [disabled]="btnBusy()" class="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-semibold">
                {{ btnBusy() ? 'Sending...' : 'Send Reset Code' }}
              </button>
            </div>
          }

          @if (fpStep() === 2) {
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Verification Code</label>
                <input type="text" [value]="rstCode()" (input)="rstCode.set($any($event.target).value)" placeholder="6-digit code" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm" />
              </div>
              <button type="button" (click)="verifyCode()" [disabled]="btnBusy()" class="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-semibold">
                {{ btnBusy() ? 'Verifying...' : 'Verify Code' }}
              </button>
            </div>
          }

          @if (fpStep() === 3) {
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                <input type="password" [value]="newPw()" (input)="newPw.set($any($event.target).value)" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm" />
              </div>
              <button type="button" (click)="finishReset()" [disabled]="btnBusy()" class="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-semibold">
                {{ btnBusy() ? 'Updating...' : 'Save New Password' }}
              </button>
            </div>
          }
        </div>
      }

      @if (pg() === 'change-password') {
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div class="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Change Password</h2>
            <div class="space-y-3">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                <input type="password" [value]="curPw()" (input)="curPw.set($any($event.target).value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                <input type="password" [value]="newPw()" (input)="newPw.set($any($event.target).value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                <input type="password" [value]="rePw()" (input)="rePw.set($any($event.target).value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              </div>
              <button type="button" (click)="changePass()" [disabled]="btnBusy()" class="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-semibold">
                {{ btnBusy() ? 'Updating...' : 'Update Password' }}
              </button>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Saved Addresses</h2>
            <div class="space-y-2 mb-4">
              @for (a of addrs(); track a._id) {
                <div class="flex items-center justify-between p-3 rounded-lg bg-gray-50 text-xs">
                  <div>
                    <p class="font-bold text-gray-800">{{ a.name }} ({{ a.city }})</p>
                    <p class="text-gray-500">{{ a.details }} • {{ a.phone }}</p>
                  </div>
                  <button type="button" (click)="delAddr(a._id)" class="text-red-500 font-semibold">Delete</button>
                </div>
              }
            </div>
            <div class="space-y-2 border-t border-gray-100 pt-4">
              <input type="text" [value]="addrNm()" (input)="addrNm.set($any($event.target).value)" placeholder="Label (e.g. Home)" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs" />
              <input type="text" [value]="shipDtls()" (input)="shipDtls.set($any($event.target).value)" placeholder="Address details" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs" />
              <div class="grid grid-cols-2 gap-2">
                <input type="tel" [value]="shipPh()" (input)="shipPh.set($any($event.target).value)" placeholder="Phone" class="px-3 py-2 border border-gray-300 rounded-lg text-xs" />
                <input type="text" [value]="shipCty()" (input)="shipCty.set($any($event.target).value)" placeholder="City" class="px-3 py-2 border border-gray-300 rounded-lg text-xs" />
              </div>
              <button type="button" (click)="saveAddr()" class="w-full py-2 rounded-lg bg-gray-800 text-white text-xs font-semibold hover:bg-gray-900">+ Save Address</button>
            </div>
          </div>
        </div>
      }

    }
  </main>

  <footer class="bg-gray-100 border-t border-gray-200 mt-12 py-8 px-4">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
      <div>
        <p class="font-bold text-gray-900">ShopZone E-Commerce</p>
        <p class="text-xs text-gray-500">Powered by Route Academy REST API v1</p>
      </div>
      <div class="flex gap-4 text-xs font-medium">
        <button type="button" (click)="go('products')" class="hover:text-emerald-600">Products</button>
        <button type="button" (click)="go('categories')" class="hover:text-emerald-600">Categories</button>
        <button type="button" (click)="go('brands')" class="hover:text-emerald-600">Brands</button>
      </div>
    </div>
  </footer>
</div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class App implements OnInit {
  base  = 'https://ecommerce.routemisr.com/api/v1';

  pg = signal('home');
  navOpen = signal(false);
  loading   = signal(false);
  btnBusy = signal(false);
  busyId = signal('');
  toastMsg = signal('');
  toastType = signal('ok');


  tok = signal('');
  usrName = signal('');
  usrId = signal('');

  prods = signal<any[]>([]);
  cats  = signal<any[]>([]);
  brnds = signal<any[]>([]);
  crt = signal<any>(null);
  wishList = signal<any[]>([]);
  ords = signal<any[]>([]);
  addrs = signal<any[]>([]);

  curPage = signal(1);
  totalPages = signal(1);
  q = signal('');
  selCat = signal('');
  selBr = signal('');
  srt = signal('');

  pDet = signal<any>(null);
  activeImg = signal('');
  cDet = signal<any>(null);
  subCats = signal<any[]>([]);
  catProds = signal<any[]>([]);
  bDet = signal<any>(null);
  brndProds = signal<any[]>([]);


  em = signal('');
  pw = signal('');
  pw2 = signal('');
  nm = signal('');
  ph = signal('');
  fpStep = signal(1);
  rstCode = signal('');
  curPw = signal('');
  newPw = signal('');
  rePw = signal('');

  addrNm = signal('');
  shipDtls = signal('');
  shipPh = signal('');
  shipCty = signal('');
  payWay = signal('cash');
  stripeUrl = signal('');

  wishIds = computed(() => this.wishList().map((x: any) => x._id));
  cartCount = computed(() => this.crt()?.numOfCartItems || this.crt()?.products?.length || 0);

  homeProds = computed(() => {
    const term = this.q().trim().toLowerCase();
    const arr = this.prods();
    if (!term) return arr.slice(0, 10);
    return arr.filter((p: any) => p.title.toLowerCase().includes(term)).slice(0, 10);
  });

  filteredProds = computed(() => {
    const term = this.q().trim().toLowerCase();
    const arr = this.prods();
    if (!term) return arr;
    return arr.filter((p: any) => p.title.toLowerCase().includes(term));
  });

  ngOnInit() {
    try {
      const saved = localStorage.getItem('fc_tok');
      if (saved) {
        this.tok.set(saved);
        this.decodeTok(saved);
      }
    } catch {}
    this.initData();
  }


  async initData() {
    this.loading.set(true);
    await Promise.all([this.loadProds(1), this.loadCats(), this.loadBrnds()]);
    if (this.tok()) {
      await Promise.all([this.loadCart(), this.loadWish(), this.loadAddrs()]);
    }
    this.loading.set(false);
  }

  msg(txt: string, tp: string = 'ok') {
    this.toastMsg.set(txt);
    this.toastType.set(tp);
    setTimeout(() => {
      if (this.toastMsg() === txt) this.toastMsg.set('');
    }, 3500);
  }

  decodeTok(t: string) {
    try {
      const part = t.split('.')[1];
      const obj = JSON.parse(atob(part));
      this.usrId.set(obj.id || '');
      this.usrName.set(obj.name || '');
    } catch {}
  }

  go(target: string) {
    this.navOpen.set(false);
    this.stripeUrl.set('');
    if ((target === 'cart' || target === 'wishlist' || target === 'orders' || target === 'change-password' || target === 'checkout') && !this.tok()) {
      this.msg('Please login first', 'err');
      this.pg.set('login');
      return;
    }
    this.pg.set(target);
    if (target === 'orders') this.loadOrds();
    if (target === 'cart') this.loadCart();
    if (target === 'wishlist') this.loadWish();
  }

  async req(path: string, meth: string = 'GET', body: any = null) {
    const hdrs: any = { 'Content-Type': 'application/json' };
    if (this.tok()) hdrs['token'] = this.tok();
    const opts: any = { method: meth, headers: hdrs };
    if (body) opts.body = JSON.stringify(body);
    const r = await fetch(this.base + path, opts);
    const d = await r.json();
    if (!r.ok) throw new Error(d.message || d.errors?.msg || 'Request failed');
    return d;
  }

  async loadProds(p: number = 1) {
    try {
      let url = `/products?limit=20&page=${p}`;
      if (this.selCat()) url += `&category[in]=${this.selCat()}`;
      if (this.selBr()) url += `&brand=${this.selBr()}`;
      if (this.srt()) url += `&sort=${this.srt()}`;
      const d = await this.req(url);
      this.prods.set(d.data || []);
      this.curPage.set(d.metadata?.currentPage || p);
      this.totalPages.set(d.metadata?.numberOfPages || 1);
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
  }

  resetFilters() {
    this.q.set('');
    this.selCat.set('');
    this.selBr.set('');
    this.srt.set('');
    this.loadProds(1);
  }

  async loadCats() {
    try {
      const d = await this.req('/categories');
      this.cats.set(d.data || []);
    } catch {}
  }

  async loadBrnds() {
    try {
      const d = await this.req('/brands');
      this.brnds.set(d.data || []);
    } catch {}
  }


  async openProd(id: string) {
    this.loading.set(true);
    try {
      const d = await this.req(`/products/${id}`);
      this.pDet.set(d.data);
      this.activeImg.set(d.data?.imageCover || '');
      this.pg.set('product-details');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
    this.loading.set(false);
  }

  async openCat(id: string) {
    this.loading.set(true);
    try {
      const [c, sc, pr] = await Promise.all([
        this.req(`/categories/${id}`),
        this.req(`/categories/${id}/subcategories`),
        this.req(`/products?category[in]=${id}`)
      ]);
      this.cDet.set(c.data);
      this.subCats.set(sc.data || []);
      this.catProds.set(pr.data || []);
      this.pg.set('category-details');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
    this.loading.set(false);
  }

  async openBrnd(id: string) {
    this.loading.set(true);
    try {
      const [b, pr] = await Promise.all([
        this.req(`/brands/${id}`),
        this.req(`/products?brand=${id}`)
      ]);
      this.bDet.set(b.data);
      this.brndProds.set(pr.data || []);
      this.pg.set('brand-details');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
    this.loading.set(false);
  }

  async loadCart() {
    try {
      const d = await this.req('/cart');
      this.crt.set(d.data);
    } catch {
      this.crt.set(null);
    }
  }

  async addToCart(id: string) {
    if (!this.tok()) {
      this.msg('Login to add items to cart', 'err');
      this.go('login');
      return;
    }
    this.busyId.set(id);
    try {
      await this.req('/cart', 'POST', { productId: id });
      await this.loadCart();
      this.msg('Added to cart');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
    this.busyId.set('');
  }

  async updCart(id: string, cnt: number) {
    if (cnt < 1) {
      await this.remCart(id);
      return;
    }
    try {
      const d = await this.req(`/cart/${id}`, 'PUT', { count: cnt });
      this.crt.set(d.data);
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
  }

  async remCart(id: string) {
    try {
      const d = await this.req(`/cart/${id}`, 'DELETE');
      this.crt.set(d.data);
      this.msg('Removed from cart');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
  }

  async clearCart() {
    try {
      await this.req('/cart', 'DELETE');
      this.crt.set(null);
      this.msg('Cart cleared');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
  }

  async loadWish() {
    try {
      const d = await this.req('/wishlist');
      this.wishList.set(d.data || []);
    } catch {}
  }

  isWished(id: string) {
    return this.wishIds().includes(id);
  }

  async toggleWish(id: string) {
    if (!this.tok()) {
      this.msg('Login to save wishlist', 'err');
      this.go('login');
      return;
    }
    if (this.isWished(id)) {
      await this.remWish(id);
    } else {
      try {
        await this.req('/wishlist', 'POST', { productId: id });
        await this.loadWish();
        this.msg('Added to wishlist');
      } catch (e: any) {
        this.msg(e.message, 'err');
      }
    }
  }

  async remWish(id: string) {
    try {
      await this.req(`/wishlist/${id}`, 'DELETE');
      await this.loadWish();
      this.msg('Removed from wishlist');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
  }

  async loadAddrs() {
    try {
      const d = await this.req('/addresses');
      this.addrs.set(d.data || []);
    } catch {}
  }

  pickAddr(a: any) {
    this.shipDtls.set(a.details || '');
    this.shipPh.set(a.phone || '');
    this.shipCty.set(a.city || '');
  }

  async saveAddr() {
    try {
      const d = await this.req('/addresses', 'POST', {
        name: this.addrNm(),
        details: this.shipDtls(),
        phone: this.shipPh(),
        city: this.shipCty()
      });
      this.addrs.set(d.data || []);
      this.addrNm.set('');
      this.msg('Address saved');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
  }

  async delAddr(id: string) {
    try {
      const d = await this.req(`/addresses/${id}`, 'DELETE');
      this.addrs.set(d.data || []);
      this.msg('Address deleted');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
  }


  async placeOrder() {
    const cid = this.crt()?._id;
    if (!cid) {
      this.msg('Cart is empty', 'err');
      return;
    }
    const body = {
      shippingAddress: {
        details: this.shipDtls(),
        phone: this.shipPh(),
        city: this.shipCty()
      }
    };
    this.btnBusy.set(true);
    try {
      if (this.payWay() === 'cash') {
        await this.req(`/orders/${cid}`, 'POST', body);
        this.crt.set(null);
        this.msg('Order placed successfully');
        this.go('orders');
      } else {
        const ret = window.location.origin;
        const d = await this.req(`/orders/checkout-session/${cid}?url=${encodeURIComponent(ret)}`, 'POST', body);
        if (d.session?.url) {
          this.stripeUrl.set(d.session.url);
          this.msg('Checkout session created');
        }
      }
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
    this.btnBusy.set(false);
  }

  async loadOrds() {
    if (!this.usrId()) return;
    try {
      const r = await fetch(`${this.base}/orders/user/${this.usrId()}`);
      const d = await r.json();
      this.ords.set(Array.isArray(d) ? d : []);
    } catch {}
  }

  async doLogin() {
    this.btnBusy.set(true);
    try {
      const d = await this.req('/auth/signin', 'POST', {
        email: this.em(),
        password: this.pw()
      });
      this.tok.set(d.token);
      try { localStorage.setItem('fc_tok', d.token); } catch {}
      this.decodeTok(d.token);
      this.msg('Welcome back!');
      await Promise.all([this.loadCart(), this.loadWish(), this.loadAddrs()]);
      this.go('home');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
    this.btnBusy.set(false);
  }

  async doRegister() {
    this.btnBusy.set(true);
    try {
      const d = await this.req('/auth/signup', 'POST', {
        name: this.nm(),
        email: this.em(),
        password: this.pw(),
        rePassword: this.pw2(),
        phone: this.ph()
      });
      if (d.token) {
        this.tok.set(d.token);
        try { localStorage.setItem('fc_tok', d.token); } catch {}
        this.decodeTok(d.token);
        this.msg('Account created!');
        this.go('home');
      } else {
        this.msg('Registered! Please login');
        this.go('login');
      }
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
    this.btnBusy.set(false);
  }

  async sendReset() {
    this.btnBusy.set(true);
    try {
      await this.req('/auth/forgotPasswords', 'POST', { email: this.em() });
      this.fpStep.set(2);
      this.msg('Reset code sent to email');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
    this.btnBusy.set(false);
  }

  async verifyCode() {
    this.btnBusy.set(true);
    try {
      await this.req('/auth/verifyResetCode', 'POST', { resetCode: this.rstCode() });
      this.fpStep.set(3);
      this.msg('Code verified');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
    this.btnBusy.set(false);
  }

  async finishReset() {
    this.btnBusy.set(true);
    try {
      const d = await this.req('/auth/resetPassword', 'PUT', {
        email: this.em(),
        newPassword: this.newPw()
      });
      if (d.token) {
        this.tok.set(d.token);
        try { localStorage.setItem('fc_tok', d.token); } catch {}
        this.decodeTok(d.token);
      }
      this.fpStep.set(1);
      this.msg('Password updated');
      this.go('home');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
    this.btnBusy.set(false);
  }

  async changePass() {
    this.btnBusy.set(true);
    try {
      const d = await this.req('/users/changeMyPassword', 'PUT', {
        currentPassword: this.curPw(),
        password: this.newPw(),
        rePassword: this.rePw()
      });
      if (d.token) {
        this.tok.set(d.token);
        try { localStorage.setItem('fc_tok', d.token); } catch {}
      }
      this.curPw.set('');
      this.newPw.set('');
      this.rePw.set('');
      this.msg('Password changed successfully');
    } catch (e: any) {
      this.msg(e.message, 'err');
    }
    this.btnBusy.set(false);
  }

  logout() {
    this.tok.set('');
    this.usrId.set('');
    this.usrName.set('');
    this.crt.set(null);
    this.wishList.set([]);
    this.ords.set([]);
    try { localStorage.removeItem('fc_tok'); } catch {}
    this.go('login');
  }
}
