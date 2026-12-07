const categories = [
  { name: "Fruits & Veg", emoji: "🍎", color: "bg-orange-100" },
  { name: "Dairy", emoji: "🥛", color: "bg-blue-100" },
  { name: "Snacks", emoji: "🍿", color: "bg-yellow-100" },
  { name: "Personal Care", emoji: "🧴", color: "bg-pink-100" },
  { name: "Home", emoji: "🏠", color: "bg-purple-100" },
  { name: "Bakery", emoji: "🍞", color: "bg-red-100" },
];

export default function CategoryList() {
  return (
    <section className="mb-8">
      <h2 className="text-lg font-bold mb-3">Shop by category</h2>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.name}
            className="flex-shrink-0 flex flex-col items-center gap-2 w-20"
          >
            <div
              className={`w-16 h-16 rounded-2xl ${cat.color} flex items-center justify-center text-2xl`}
            >
              {cat.emoji}
            </div>
            <span className="text-xs font-medium text-center">{cat.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}