import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Quote, Star, StarHalf } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const TESTIMONIALS = [
  {
    name: "Мария Димитрова",
    location: "гр. София",
    role: "Кухня по поръчка",
    content: "Изключително доволна съм от новата си кухня! Андрей разбра точно какво искам и предложи страхотни идеи за оптимизация на пространството. Качеството на материалите и монтажа е безупречно.",
    initials: "МД",
    rating: 5,
  },
  {
    name: "Георги Стоянов",
    location: "гр. Нови Искър",
    role: "Гардероби и антре",
    content: "Търсихме майстор, който работи прецизно и в срок. Андрей надмина очакванията ни. Гардеробите са здрави, функционални и пасват перфектно. Препоръчвам с две ръце!",
    initials: "ГС",
    rating: 5,
  },
  {
    name: "Елена Иванова",
    location: "гр. Перник",
    role: "Детска стая",
    content: "Детската стая стана вълшебна! Много внимание беше отделено на безопасността и избора на цветове. Децата са влюбени в новото си легло на два етажа.",
    initials: "ЕИ",
    rating: 4.5,
  },
  {
    name: "Петър Николов",
    location: "гр. София",
    role: "Обзавеждане за хол",
    content: "Масивните мебели, които поръчахме за всекидневната, са истински шедьовър. Личи си майсторството и любовта към дървото. Благодаря за професионализма!",
    initials: "ПН",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-blue">
            Какво казват нашите клиенти
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Вашето удовлетворение е нашата най-голяма награда.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          {TESTIMONIALS.map((t, i) => (
            <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
              <CardHeader className="pb-2">
                <div className="flex gap-0.5 mb-2">
                  {Array.from({ length: 5 }).map((_, index) => {
                    const starValue = index + 1;
                    if (t.rating >= starValue) {
                      return (
                        <Star
                          key={index}
                          className="size-4 fill-brand-green text-brand-green"
                        />
                      );
                    } else if (t.rating >= starValue - 0.5) {
                      return (
                        <div key={index} className="relative size-4">
                          <Star className="absolute inset-0 size-4 text-brand-green" />
                          <StarHalf className="absolute inset-0 size-4 fill-brand-green text-brand-green" />
                        </div>
                      );
                    } else {
                      return (
                        <Star
                          key={index}
                          className="size-4 text-muted-foreground"
                        />
                      );
                    }
                  })}
                </div>
                <Quote className="size-8 text-brand-blue/20 mb-2" />
              </CardHeader>
              <CardContent className="space-y-6 flex-grow flex flex-col">
                <p className="text-sm font-sans italic text-muted-foreground leading-relaxed flex-grow">
                  &quot;{t.content}&quot;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-muted">
                  <Avatar className="size-10 bg-brand-blue text-white font-bold">
                    <AvatarFallback>{t.initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">{t.name}</span>
                    <span className="text-xs text-muted-foreground">{t.location}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

