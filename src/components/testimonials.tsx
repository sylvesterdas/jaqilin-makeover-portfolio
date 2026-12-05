"use client";

import { useLocale } from "@/components/locale-provider";
import { isMalayalam } from "@/lib/locale";
import { Star, Award, ShieldCheck, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import WhatsAppCta from "@/components/whatsapp-cta";
import { GOOGLE_REVIEW_URL } from "@/lib/contact-links";
import { event } from "@/lib/events";

export default function Testimonials() {
  const { locale } = useLocale();
  const inMalayalam = isMalayalam(locale);

  const reviews = [
    {
      name: inMalayalam ? "അഞ്ജലി കൃഷ്ണ" : "Anjali Krishna",
      functionType: inMalayalam ? "ഹിന്ദു വെഡിങ് & മുഹൂർത്തം" : "Hindu Wedding & Muhurtham",
      location: inMalayalam ? "തിരുവനന്തപുരം" : "Thiruvananthapuram",
      comment: inMalayalam
        ? "മേക്കപ്പ് വളരെ natural ആയിരുന്നു, ഫോട്ടോസിലും ഒറിജിനൽ ലുക്ക് കിട്ടി. മുഹൂർത്തം മുതൽ റിസപ്ഷൻ കഴിയും വരെ ഒരു കേടും കൂടാതെ ഫ്രഷ് ആയി നിന്നു. സാരി ഡ്രേപ്പിങ്ങും ഒരുപാട് കംഫർട്ടബിൾ ആയിരുന്നു!"
        : "The makeup felt so natural and photographed beautifully without looking heavy. It stayed fresh from the morning muhurtham all the way through the reception. Her saree draping was super neat and comfortable!",
      rating: 5,
    },
    {
      name: inMalayalam ? "അതുല്യ രാജ്" : "Atulya Raj",
      functionType: inMalayalam ? "ഹിന്ദു റിസപ്ഷൻ ലുക്ക്" : "Hindu Reception Look",
      location: inMalayalam ? "ലോ കോളേജ്" : "Law College",
      comment: inMalayalam
        ? "Thank you so much! റിസപ്ഷന് വന്നവരെല്ലാം മേക്കപ്പിനെ കുറിച്ച് നല്ല അഭിപ്രായമാണ് പറഞ്ഞത്. മേക്കപ്പ് നന്നായി last ചെയ്യുകയും ചെയ്തു."
        : "Thank you so much! Everyone who came to the reception had such lovely things to say about my look. It lasted really well too.",
      rating: 5,
    },
    {
      name: inMalayalam ? "സായൂജ്യ" : "Sayoojya",
      functionType: inMalayalam ? "ബ്രൈഡൽ മേക്കപ്പ്" : "Bridal Makeover",
      location: inMalayalam ? "നേമം" : "Nemom",
      comment: inMalayalam
        ? "മേക്കപ്പ് വളരെ നന്നായിരുന്നു, കണ്ട എല്ലാവർക്കും ഒരുപാട് ഇഷ്ടമായി. കൂടെ സംസാരിച്ചിരുന്നപ്പോൾ തന്നെ ടെൻഷൻ ഒക്കെ മാറി നല്ല stress-free ആയി ഇരിക്കാൻ പറ്റി. മേക്കപ്പ് നല്ല long-lasting ആയിരുന്നു. Thank you so much chechi!"
        : "The makeup was really nice and everyone loved it! Jaqilin chechi was so friendly and chatting with her kept me completely calm and stress-free throughout. The look was truly long-lasting. Thank you so much!",
      rating: 5,
    },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-24 bg-card/40 border-t border-border/40">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="h-3.5 w-3.5" />
            <span>{inMalayalam ? "വിശ്വസനീയ സേവനം" : "Lakmé Certified Artist"}</span>
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
            {inMalayalam ? "വധുക്കളുടെ അനുഭവങ്ങൾ" : "Words from Happy Brides"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-foreground/70">
            {inMalayalam
              ? "ഓരോ വിവാഹത്തിനും നൽകുന്ന ശ്രദ്ധയും സ്നേഹവും"
              : "Real reviews from brides across Thiruvananthapuram and nearby regions"}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <Card
              key={idx}
              className="bg-card border-border/60 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <CardContent className="p-6 sm:p-7 flex flex-col justify-between h-full">
                <div>
                  {/* Stars */}
                  <div className="flex items-center gap-1 text-amber-500 mb-4" aria-label="5 out of 5 stars">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-500" />
                    ))}
                  </div>

                  {/* Review text */}
                  <p className="text-sm sm:text-base leading-relaxed text-foreground/80 italic mb-6">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                {/* Author Details */}
                <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                  <div>
                    <h3 className="font-headline text-base font-semibold text-foreground">
                      {review.name}
                    </h3>
                    <p className="text-xs text-primary font-medium">
                      {review.functionType}
                    </p>
                  </div>
                  <span className="text-xs text-foreground/50">
                    {review.location}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Past clients: send them to the Google Business Profile review form */}
        <p className="mt-6 text-center text-sm text-foreground/70">
          {inMalayalam ? "ഞങ്ങളുടെ കൂടെ മേക്കപ്പ് ചെയ്തിട്ടുണ്ടോ?" : "Had your makeup done with us?"}{" "}
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-primary underline-offset-4 hover:underline"
            onClick={() => event({ action: "click_google_review", category: "engagement", label: "Testimonials", value: 1 })}
          >
            <Star className="h-4 w-4 fill-current" />
            {inMalayalam ? "Google-ൽ റിവ്യൂ ഇടാം" : "Leave a Google review"}
          </a>
        </p>

        {/* Trust Badges Row */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-center">
          <div className="p-4 rounded-xl bg-background border border-border/50">
            <ShieldCheck className="h-6 w-6 text-primary mx-auto mb-2" />
            <h4 className="font-headline text-sm font-semibold">{inMalayalam ? "സർട്ടിഫൈഡ് പ്രൊഫഷണൽ" : "Certified Artist"}</h4>
            <p className="text-xs text-foreground/60 mt-0.5">Lakmé Academy Trained</p>
          </div>
          <div className="p-4 rounded-xl bg-background border border-border/50">
            <Heart className="h-6 w-6 text-primary mx-auto mb-2" />
            <h4 className="font-headline text-sm font-semibold">{inMalayalam ? "നാച്ചുറൽ ഫിനിഷ്" : "Natural Long-Wear"}</h4>
            <p className="text-xs text-foreground/60 mt-0.5">{inMalayalam ? "ലൈറ്റ്-വെയ്റ്റ് മേക്കപ്പ്" : "No cakey or heavy layers"}</p>
          </div>
          <div className="p-4 rounded-xl bg-background border border-border/50">
            <Star className="h-6 w-6 text-primary mx-auto mb-2" />
            <h4 className="font-headline text-sm font-semibold">{inMalayalam ? "ഹോം & വെന്യൂ സർവീസ്" : "Home & Venue Service"}</h4>
            <p className="text-xs text-foreground/60 mt-0.5">{inMalayalam ? "തിരുവനന്തപുരം മുഴുവൻ" : "Across Thiruvananthapuram"}</p>
          </div>
          <div className="p-4 rounded-xl bg-background border border-border/50">
            <Award className="h-6 w-6 text-primary mx-auto mb-2" />
            <h4 className="font-headline text-sm font-semibold">{inMalayalam ? "കംപ്ലീറ്റ് ബ്രൈഡൽ കെയർ" : "All-in-One Package"}</h4>
            <p className="text-xs text-foreground/60 mt-0.5">{inMalayalam ? "ഹെയർ + സാരി ഡ്രേപ്പിംഗ്" : "Makeup + Hair + Saree"}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="text-sm sm:text-base text-foreground/75">
            {inMalayalam ? "നിങ്ങളുടെ വിവാഹ തീയതി ഒഴിവുണ്ടോ എന്ന് അറിയണോ?" : "Want the same look for your wedding?"}
          </p>
          <WhatsAppCta placement="testimonials" />
        </div>
      </div>
    </section>
  );
}
