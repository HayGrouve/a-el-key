import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Общи условия | Андрей Какрински",
  description: "Общи условия за ползване на уебсайта на Мебели Андрей Какрински.",
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-heading font-bold text-brand-blue mb-8">
        Общи условия
      </h1>
      <div className="prose prose-slate max-w-none space-y-6 text-muted-foreground">
        <p>
          Добре дошли в уебсайта на Мебели Андрей Какрински. Използвайки този сайт, Вие се съгласявате със следните общи условия.
        </p>
        
        <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Използване на сайта</h2>
        <p>
          Съдържанието на страниците на този уебсайт е за Ваша обща информация и употреба. То подлежи на промяна без предизвестие.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">2. Интелектуална собственост</h2>
        <p>
          Този уебсайт съдържа материали, които са наша собственост или са лицензирани за нас. Тези материали включват, но не се ограничават до дизайн, оформление, външен вид и графики. Възпроизвеждането е забранено.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">3. Точност на информацията</h2>
        <p>
          Ние се стремим да поддържаме информацията на сайта актуална и точна, но не даваме никакви гаранции за пълнотата или точността на публикуваните материали.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">4. Ограничение на отговорността</h2>
        <p>
          Използването на каквато и да е информация или материали от този уебсайт е изцяло на Ваш собствен риск, за което ние не носим отговорност.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">5. Връзки към други сайтове</h2>
        <p>
          Този уебсайт може да включва връзки към други уебсайтове. Тези връзки са предоставени за Ваше удобство и не означават, че подкрепяме тези сайтове.
        </p>

        <p className="mt-12 text-sm italic">
          Последна актуализация: {new Date().toLocaleDateString('bg-BG')}
        </p>
      </div>
    </div>
  );
}

