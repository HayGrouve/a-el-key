export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-blue mb-6">
        Мебели на Андрей Какрински
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl mb-10">
        Качествена изработка на мебели по поръчка в София и Нови Искър. 
        Очаквайте нашия нов каталог съвсем скоро!
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <div className="px-6 py-3 bg-brand-green text-white rounded-full font-bold">
          Професионализъм
        </div>
        <div className="px-6 py-3 bg-brand-blue text-white rounded-full font-bold">
          Качество
        </div>
        <div className="px-6 py-3 bg-muted text-muted-foreground rounded-full font-bold border">
          Индивидуален подход
        </div>
      </div>
    </div>
  );
}
