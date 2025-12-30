import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Политика за поверителност | Андрей Какрински",
  description: "Политика за поверителност и защита на личните данни на Мебели Андрей Какрински.",
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-heading font-bold text-brand-blue mb-8">
        Политика за поверителност
      </h1>
      <div className="prose prose-slate max-w-none space-y-6 text-muted-foreground">
        <p>
          Вашата поверителност е важна за нас. Тази политика обяснява как събираме, използваме и защитаваме Вашата лична информация.
        </p>
        
        <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Събиране на информация</h2>
        <p>
          Ние събираме информация само когато се свързвате с нас чрез предоставените форми за контакт, имейл или телефон. Тази информация може да включва Вашето име, телефонен номер и имейл адрес.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">2. Използване на информацията</h2>
        <p>
          Информацията, която събираме, се използва единствено за:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Обработка на Вашите запитвания и изготвяне на оферти;</li>
          <li>Комуникация с Вас относно Вашите проекти;</li>
          <li>Подобряване на нашите услуги.</li>
        </ul>

        <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">3. Защита на данните</h2>
        <p>
          Ние прилагаме различни мерки за безопасност, за да поддържаме сигурността на Вашата лична информация. Не продаваме, не търгуваме и не прехвърляме Вашата лична информация на външни лица.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">4. Бисквитки (Cookies)</h2>
        <p>
          Нашият уебсайт може да използва „бисквитки“, за да подобри потребителското изживяване. Можете да изберете да настроите уеб браузъра си да отказва бисквитките.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">5. Вашите права</h2>
        <p>
          Имате право по всяко време да поискате информация за личните данни, които съхраняваме за Вас, както и да поискате тяхното коригиране или изтриване.
        </p>

        <p className="mt-12 text-sm italic">
          Последна актуализация: {new Date().toLocaleDateString('bg-BG')}
        </p>
      </div>
    </div>
  );
}

