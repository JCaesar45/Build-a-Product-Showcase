// Product Showcase - TypeScript Implementation

interface Item {
  type: "book" | "electronics" | "clothing";
  id: string;
  price: number;
}

interface Book extends Item {
  type: "book";
  title: string;
  author: string;
}

interface Electronics extends Item {
  type: "electronics";
  item: string;
  model: string;
  warranty?: number;
}

interface Clothing extends Item {
  type: "clothing";
  item: string;
  brand: string;
  size?: "S" | "M" | "L";
}

type Product = Book | Electronics | Clothing;

class Collection<T> {
  items: T[];

  constructor(items: T[]) {
    this.items = items;
  }

  getAll(): T[] {
    return this.items;
  }

  filter(callback: (item: T) => boolean): T[] {
    return this.items.filter(callback);
  }
}

function renderProduct(product: Product): string {
  let details = "";

  if (product.type === "book") {
    const book = product as Book;
    details = `Book: ${book.title} by ${book.author}`;
  } else if (product.type === "electronics") {
    const electronics = product as Electronics;
    details = `Electronics: ${electronics.item} - ${electronics.model}`;
    if (electronics.warranty !== undefined) {
      details += ` - Warranty: ${electronics.warranty} year(s)`;
    }
  } else if (product.type === "clothing") {
    const clothing = product as Clothing;
    details = `Clothing: ${clothing.item} by ${clothing.brand}`;
    if (clothing.size !== undefined) {
      details += ` - Size ${clothing.size}`;
    }
  } else {
    throw new Error(`Unknown product type: ${JSON.stringify(product)}`);
  }

  return `
    <div class="item" id="${product.id}">
      <div class="price">$${product.price.toFixed(2)}</div>
      <div class="product-info">${details}</div>
    </div>
  `;
}

const products = new Collection<Product>([
  {
    type: "book",
    id: "book-001",
    price: 24.99,
    title: "Dune",
    author: "Frank Herbert"
  },
  {
    type: "book",
    id: "book-002",
    price: 18.50,
    title: "The Name of the Wind",
    author: "Patrick Rothfuss"
  },
  {
    type: "electronics",
    id: "elec-001",
    price: 899.99,
    item: "Wireless Headphones",
    model: "Sony WH-1000XM5",
    warranty: 2
  },
  {
    type: "electronics",
    id: "elec-002",
    price: 1299.00,
    item: "Smartphone",
    model: "Galaxy S24 Ultra",
    warranty: 1
  },
  {
    type: "clothing",
    id: "cloth-001",
    price: 65.00,
    item: "Denim Jacket",
    brand: "Levi's",
    size: "M"
  },
  {
    type: "clothing",
    id: "cloth-002",
    price: 35.99,
    item: "Hooded Sweatshirt",
    brand: "Champion",
    size: "L"
  }
]);

function showProducts(filterType?: "book" | "electronics" | "clothing"): void {
  const output = document.getElementById("output") as HTMLDivElement;
  if (!output) return;

  let filtered: Product[];

  if (filterType) {
    filtered = products.filter((p: Product) => p.type === filterType);
  } else {
    filtered = products.getAll();
  }

  const htmlContent = filtered.map(renderProduct).join("");
  output.innerHTML = htmlContent;
}

// Initialize the app
document.addEventListener("DOMContentLoaded", () => {
  // Show all products by default
  showProducts();

  // Button event listeners
  const allBtn = document.getElementById("all");
  const booksBtn = document.getElementById("books");
  const electronicsBtn = document.getElementById("electronics");
  const clothingBtn = document.getElementById("clothing");

  allBtn?.addEventListener("click", () => showProducts());
  booksBtn?.addEventListener("click", () => showProducts("book"));
  electronicsBtn?.addEventListener("click", () => showProducts("electronics"));
  clothingBtn?.addEventListener("click", () => showProducts("clothing"));
});
