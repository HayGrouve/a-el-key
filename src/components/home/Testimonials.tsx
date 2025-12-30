import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Quote, Star, StarHalf } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const TESTIMONIALS = [
  {
    name: "Мария Димитрова",
    location: "гр. София",
    role: "Кухня по поръчка",
    content:
      "Изключително доволна съм от новата си кухня! Андрей разбра точно какво искам и предложи страхотни идеи за оптимизация на пространството. Качеството на материалите и монтажа е безупречно.",
    initials: "МД",
    image: "/profile_images/mariq.jpg",
    rating: 5,
  },
  {
    name: "Георги Стоянов",
    location: "гр. Нови Искър",
    role: "Гардероби и антре",
    content:
      "Търсихме майстор, който работи прецизно и в срок. Андрей надмина очакванията ни. Гардеробите са здрави, функционални и пасват перфектно. Препоръчвам с две ръце!",
    initials: "ГС",
    image: "/profile_images/georgi.jpg",
    rating: 5,
  },
  {
    name: "Елена Иванова",
    location: "гр. Перник",
    role: "Детска стая",
    content:
      "Детската стая стана вълшебна! Много внимание беше отделено на безопасността и избора на цветове. Децата са влюбени в новото си легло на два етажа.",
    initials: "ЕИ",
    image: "/profile_images/elena.jpg",
    rating: 4.5,
  },
  {
    name: "Петър Николов",
    location: "гр. София",
    role: "Обзавеждане за хол",
    content:
      "Масивните мебели, които поръчахме за всекидневната, са истински шедьовър. Личи си майсторството и любовта към дървото. Благодаря за професионализма!",
    initials: "ПН",
    image: "/profile_images/petur.jpg",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="bg-muted/30 py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 space-y-4 text-center">
          <h2 className="font-heading text-brand-blue text-3xl font-bold md:text-4xl">
            Какво казват нашите клиенти
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            Вашето удовлетворение е нашата най-голяма награда.
          </p>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-8 grid grid-cols-1 gap-6 delay-300 duration-1000 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <Card
              key={i}
              className="flex h-full flex-col border-none shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <CardHeader className="pb-2">
                <div className="mb-2 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, index) => {
                    const starValue = index + 1;
                    if (t.rating >= starValue) {
                      return (
                        <Star
                          key={index}
                          className="fill-brand-green text-brand-green size-4"
                        />
                      );
                    } else if (t.rating >= starValue - 0.5) {
                      return (
                        <div key={index} className="relative size-4">
                          <Star className="text-brand-green absolute inset-0 size-4" />
                          <StarHalf className="fill-brand-green text-brand-green absolute inset-0 size-4" />
                        </div>
                      );
                    } else {
                      return (
                        <Star
                          key={index}
                          className="text-muted-foreground size-4"
                        />
                      );
                    }
                  })}
                </div>
                <Quote className="text-brand-blue/20 mb-2 size-8" />
              </CardHeader>
              <CardContent className="flex grow flex-col space-y-6">
                <p className="text-muted-foreground grow font-sans text-sm leading-relaxed italic">
                  &quot;{t.content}&quot;
                </p>
                <div className="border-muted flex items-center gap-3 border-t pt-4">
                  <Avatar className="border-muted size-10 border">
                    {t.image && (
                      <AvatarImage
                        src={t.image}
                        alt={t.name}
                        className="object-cover"
                      />
                    )}
                    <AvatarFallback className="bg-brand-blue font-bold text-white">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-foreground text-sm font-bold">
                      {t.name}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {t.location}
                    </span>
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
