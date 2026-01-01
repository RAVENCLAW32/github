import { footerInfo } from "@/lib/data";
import { Mail, MapPin, Phone, Stethoscope } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
        <div className="flex flex-col gap-2">
          <a href="#" className="flex items-center gap-2 mb-2">
            <Stethoscope className="h-7 w-7" />
            <span className="font-headline text-2xl font-bold">
              MediSnap
            </span>
          </a>
          <p className="text-sm text-primary-foreground/80">
            Your trusted partner for a healthier, brighter smile.
          </p>
        </div>

        <div>
          <h3 className="font-headline text-lg font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{footerInfo.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href={`tel:${footerInfo.phone}`} className="hover:underline">{footerInfo.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href={`mailto:${footerInfo.email}`} className="hover:underline">{footerInfo.email}</a>
            </li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-headline text-lg font-semibold mb-4">Business Hours</h3>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            {footerInfo.hours.map((line, index) => (
                <li key={index}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container max-w-7xl mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
        <p>&copy; {new Date().getFullYear()} MediSnap. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
