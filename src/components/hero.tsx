import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { heroSlides } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {heroSlides.map((slide) => (
              <CarouselItem key={slide.id}>
                <Card className="overflow-hidden">
                  <div className="grid md:grid-cols-2">
                    <div className="relative h-64 md:h-auto">
                        <Image
                            src={slide.imageUrl}
                            alt={slide.description}
                            data-ai-hint={slide.imageHint}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <CardContent className="flex flex-col justify-center p-8 md:p-12">
                      <span className="mb-2 text-sm font-semibold tracking-wider uppercase text-primary">
                        {slide.specialization}
                      </span>
                      <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        {slide.title}
                      </h1>
                      <p className="mt-4 max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        {slide.description}
                      </p>
                    </CardContent>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 hidden md:inline-flex" />
          <CarouselNext className="absolute right-4 hidden md:inline-flex" />
        </Carousel>
      </div>
    </section>
  );
}
