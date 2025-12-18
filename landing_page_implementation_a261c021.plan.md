---
name: Landing Page Implementation
overview: This plan covers the implementation of the main landing page, including the Hero section, featured products from Convex, hardcoded testimonials, and a final contact CTA.
todos:
  - id: create-product-card-component
    content: Create reusable ProductCard component in src/components/products/ProductCard.tsx
    status: pending
  - id: implement-hero-section
    content: Implement Hero section with primary/secondary CTAs
    status: pending
  - id: implement-featured-products-section
    content: Implement FeaturedProducts section fetching data from Convex
    status: pending
  - id: implement-testimonials-section
    content: Implement Testimonials section with 4 hardcoded reviews
    status: pending
  - id: implement-contact-cta-section
    content: Implement final Contact CTA section with phone/Viber links
    status: pending
  - id: assemble-landing-page-main
    content: Assemble landing page sections in src/app/(public)/page.tsx
    status: pending
---

# Implementation Plan: Phase 4 - Landing Page

## 1. Component Breakdown

Create a dedicated folder `[src/components/home](src/components/home)` for landing page specific components and `[src/components/products](src/components/products)` for reusable product components.

### 1.1 Hero Section

Create `[src/components/home/Hero.tsx](src/components/home/Hero.tsx)`:

- High-impact heading: "Мебели по поръчка с качество без компромис".
- Subheading emphasizing 25+ years of experience and craftsmanship in Sofia/Novi Iskar.
- Primary CTA: "Разгледайте каталога" (links to `/products`).
- Secondary CTA: "За нас" (links to `/about`).
- Background: A high-quality professional carpentry placeholder image (from Unsplash) with a dark overlay for text readability.

### 1.2 Featured Products Grid

Create `[src/components/home/FeaturedProducts.tsx](src/components/home/FeaturedProducts.tsx)`:

- Heading: "Избрани проекти".
- Data Logic: Fetch products using `useQuery(api.products.getFeatured)`.
- Fallback: If no products are found in Convex, display 3 hardcoded placeholder products to showcase the UI.
- UI: A responsive grid (1 col mobile, 2 col tablet, 3 col desktop) with **16:9 aspect ratio** for product images.
- Component: `[src/components/products/ProductCard.tsx](src/components/products/ProductCard.tsx)` (reusable).

### 1.3 Testimonials Section

Create `[src/components/home/Testimonials.tsx](src/components/home/Testimonials.tsx)`:

- Heading: "Какво казват нашите клиенти".
- 4 Hardcoded cards using shadcn/ui `Card`:
  1. **Мария Димитрова (София)**: Focus on kitchen quality and installation.
  2. **Георги Стоянов (Нови Искър)**: Focus on wardrobe functionality and space optimization.
  3. **Елена Иванова (Перник)**: Focus on safety and colors for a children's room.
  4. **Петър Николов (София)**: Focus on living room design and durability.

### 1.4 Contact CTA Section

Create `[src/components/home/ContactCTA.tsx](src/components/home/ContactCTA.tsx)`:

- Section with brand-blue background.
- Heading: "Имате проект в предвид?".
- Subheading: "Свържете се с нас за безплатна консултация и оферта".
- Buttons: "Обадете се сега" (tel link) and "Пишете ни във Viber" (viber link).

## 2. Main Landing Page Assembly

Update `[src/app/(public)/page.tsx](src/app/(public)/page.tsx)` to compose the above components in order:

1. `Hero`
2. `FeaturedProducts`
3. `Testimonials`
4. `ContactCTA`

Apply **subtle entry animations** (fade-in, slide-up) to each section as they enter the viewport.

## 3. Styling & Typography

- **Headings**: Use `font-heading` (Montserrat) with `text-brand-blue`.
- **Body**: Use `font-sans` (Inter).
- **Accents**: Use `brand-green` for icons and highlights.

---

## Architecture Diagram

```mermaid
graph TD
    Page["(public)/page.tsx"] --> Hero
    Page --> Featured["FeaturedProducts"]
    Page --> Testimonials
    Page --> CTA["ContactCTA"]

    Featured -->|useQuery| Convex["Convex API"]
    Featured --> Card["ProductCard"]

    Hero -->|Link| Products["/products"]
    CTA -->|tel| Phone["+359 87 656 6262"]
    CTA -->|viber| Viber["Viber App"]
```
