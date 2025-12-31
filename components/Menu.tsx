import { menuData, menuCategories } from "@/data/menu";
import MenuCard from "./MenuCard";

export default function Menu() {
  return (
    <section id="menu" className="py-20 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-800 mb-4">
            Our Menu
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Discover our carefully crafted dishes, made with the finest ingredients
          </p>
        </div>

        {menuCategories.map((category) => {
          const categoryItems = menuData.filter(
            (item) => item.category === category.id
          );

          return (
            <div key={category.id} className="mb-20 last:mb-0">
              <div className="text-center mb-12">
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-stone-800 mb-2">
                  {category.name}
                </h3>
                <p className="text-stone-600 italic">{category.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryItems.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
