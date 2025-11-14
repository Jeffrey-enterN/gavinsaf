'use client';

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

const carouselImages = [
    {
        "src": "https://storage.googleapis.com/studiostore/7a4a2592-0b73-4533-8255-081c7e2b7405.jpeg",
        "alt": "A cat smoking a cigar reads a newspaper in a litter box while a man in a 'Bad at Fortnite' shirt looks on sadly.",
        "hint": "cat fortnite"
    },
    {
        "src": "https://storage.googleapis.com/studiostore/65a3962d-08a8-4443-882d-b0a20a56b460.jpeg",
        "alt": "A cartoon drawing of a person wearing a 'Bad at Fortnite' t-shirt, sitting in a chair with a cat.",
        "hint": "cartoon fortnite"
    },
    {
        "src": "https://storage.googleapis.com/studiostore/1b8b8d9a-8e2b-4b2a-9e1e-2c9a9f7e5b7b.jpeg",
        "alt": "A man in a 'Bad at Fortnite' t-shirt is being arrested by a cat police officer.",
        "hint": "cat police"
    }
];

export function PhotoCarousel() {
  return (
    <div className="border-2 border-primary p-1">
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 4000,
            stopOnInteraction: true,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {carouselImages.map((item, index) => (
            <CarouselItem key={index}>
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  data-ai-hint={item.hint}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {/* The design doesn't have next/prev buttons, but these are kept for accessibility if needed, though hidden */}
        <CarouselPrevious className="hidden" />
        <CarouselNext className="hidden" />
      </Carousel>
    </div>
  );
}
