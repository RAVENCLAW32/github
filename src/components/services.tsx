import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/lib/data";

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Services</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Comprehensive Dental Care</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                From routine check-ups to advanced cosmetic procedures, we offer a wide range of services to meet your needs.
            </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {services.map((service) => (
            <Dialog key={service.id}>
              <DialogTrigger asChild>
                <Card className="group text-center p-4 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-4 transition-colors group-hover:bg-accent/40">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-base font-headline">{service.name}</CardTitle>
                  </CardHeader>
                </Card>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                  <DialogTitle className="font-headline text-2xl">{service.name}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="relative h-64 w-full rounded-md overflow-hidden">
                    <Image
                      src={service.imageUrl}
                      alt={service.name}
                      data-ai-hint={service.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <DialogDescription className="text-base text-foreground">
                    {service.description}
                  </DialogDescription>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
