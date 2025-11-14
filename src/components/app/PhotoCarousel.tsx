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
        "src": "https://images.unsplash.com/photo-1618338781933-46735a22d5d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxjYXJ0b29uJTIwY2F0JTIwaW4lMjBjb3AlMjB1bmlmb3JtfGVufDB8fHx8MTc0MjQ4NjM4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
        "alt": "Cartoon cat police officer arresting a person.",
        "hint": "cartoon cat"
    },
    {
        "src": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXR8ZW58MHx8fHwxNzQyNDg2NDQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
        "alt": "A regular cat.",
        "hint": "cat"
    },
    {
        "src": "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxjYXJ0b29uJTIwY2F0fGVufDB8fHx8MTc0MjQ4NjQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080",
        "alt": "A cartoon cat with sunglasses.",
        "hint": "cartoon cat"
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
