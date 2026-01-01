import Image from "next/image";
import { aboutDoctor } from "@/lib/data";
import { Card } from "./ui/card";

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <Card className="overflow-hidden shadow-lg">
            <div className="grid gap-10 md:grid-cols-2">
                <div className="relative min-h-[300px] md:min-h-full">
                    <Image
                        src={aboutDoctor.imageUrl}
                        alt={`Portrait of ${aboutDoctor.name}`}
                        data-ai-hint={aboutDoctor.imageHint}
                        width={600}
                        height={600}
                        className="h-full w-full object-cover object-center"
                    />
                </div>
                <div className="flex flex-col justify-center p-8">
                    <div className="space-y-4">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                        Meet {aboutDoctor.name}
                    </h2>
                    <p className="text-primary font-semibold">{aboutDoctor.title}</p>
                    <p className="text-muted-foreground md:text-lg/relaxed">
                        {aboutDoctor.bio}
                    </p>
                    </div>
                </div>
            </div>
        </Card>
      </div>
    </section>
  );
}
