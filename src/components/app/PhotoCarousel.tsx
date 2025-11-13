'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import Autoplay from 'embla-carousel-autoplay';

export function PhotoCarousel() {
  return (
    <section className="w-full">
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
          {PlaceHolderImages.map((item, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="overflow-hidden">
                  <CardContent className="relative flex aspect-video items-center justify-center p-0">
                    <Image
                      src={item.imageUrl}
                      alt={item.type === 'photo' ? item.description : item.name}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                      data-ai-hint={item.imageHint}
                    />
                    {item.type === 'sponsor' ? (
                      <>
                        <div className="absolute inset-0 bg-black/50" />
                        <div className="relative z-10 text-center text-white p-4">
                          <Badge variant="secondary" className="mb-2">Sponsored</Badge>
                          <h3 className="text-2xl font-bold">{item.name}</h3>
                        </div>
                      </>
                    ) : (
                      <>
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
                         <p className="absolute bottom-4 left-4 text-white font-semibold z-10">{item.description}</p>
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </section>
  );
}
