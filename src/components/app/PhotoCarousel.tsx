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
        "src": "https://firebasestorage.googleapis.com/v0/b/studio-8692957171-66e6d.firebasestorage.app/o/AB3C599C-2E09-4778-A64B-A8E60D59337A_1750105792044.png?alt=media&token=3d13bbc1-5284-4698-84fd-66e5a42e9fad",
        "alt": "A dramatic scene with a figure in a futuristic suit and a massive, detailed monster.",
        "hint": "future monster"
    },
    {
        "src": "https://firebasestorage.googleapis.com/v0/b/studio-8692957171-66e6d.firebasestorage.app/o/7C270A7F-4085-40C7-9B3E-2B984EAE6506_1755299618880.png?alt=media&token=0a28bacb-2607-4490-83db-f458872f3f31",
        "alt": "A close-up of a futuristic soldier in a high-tech helmet and armor.",
        "hint": "futuristic soldier"
    },
    {
        "src": "https://firebasestorage.googleapis.com/v0/b/studio-8692957171-66e6d.firebasestorage.app/o/29a0b3f7-61d1-4d87-bcd8-c75c2db57654_1750041933683%20(1).png?alt=media&token=167b307e-fe5d-4894-a59f-e2249a91584b",
        "alt": "A figure in a futuristic suit looks out over a desolate, rocky landscape with a dramatic sky.",
        "hint": "futuristic landscape"
    },
    {
        "src": "https://firebasestorage.googleapis.com/v0/b/studio-8692957171-66e6d.firebasestorage.app/o/07a06c66-4be2-4e14-9749-b7308720b91e_1750041933683.png?alt=media&token=1a8e321f-6f78-41d8-beff-071fcb305746",
        "alt": "A heroic figure in a futuristic setting, holding a glowing staff with a city in the background.",
        "hint": "future hero"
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
