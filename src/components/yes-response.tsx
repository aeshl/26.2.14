
"use client";

import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Celebration from './celebration';
import { Button } from './ui/button';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

// Using a star/sparkle element for a different celebratory feel.
const Sparkle = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={cn("absolute text-primary/10 pointer-events-none", className)}
    >
        <path d="M12 2l2.35 7.18h7.65l-6.18 4.45 2.36 7.17-6.18-4.45-6.18 4.45 2.36-7.17-6.18-4.45h7.65z"/>
    </svg>
);


export default function YesResponse({ onFinished }: { onFinished: () => void }) {
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('valentine-gallery'));

  return (
    <>
      <Celebration />
      <div className="fixed inset-0 bg-background/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-500">
        <div className="w-full max-w-xl">
          <Card className="relative bg-card/95 border-primary/30 shadow-2xl animate-in fade-in zoom-in-95 duration-500 overflow-hidden">
            <Sparkle className="-top-2 -left-2 w-16 h-16" />
            <Sparkle className="top-1/4 -right-4 w-12 h-12 rotate-45" />
            <Sparkle className="bottom-4 -left-8 w-20 h-20 rotate-[30deg]" />
            <Sparkle className="-bottom-8 right-1/4 w-24 h-24 rotate-[-15deg]" />
            <CardContent className="relative z-10 flex flex-col items-center justify-center p-6 sm:p-10 text-center">
              <div className="relative mb-4 mt-8">
                <h2 className="font-headline text-4xl md:text-5xl text-primary">You Said Yes!</h2>
              </div>
              
              <p className="text-foreground/80 mb-6 max-w-md">Here's to our journey and the many more memories we'll create together</p>
              <Carousel className="w-full max-w-xs sm:max-w-sm">
                <CarouselContent>
                  {galleryImages.map((image) => (
                    <CarouselItem key={image.id}>
                      <div className="p-1">
                        <Card>
                          <CardContent className="flex aspect-square items-center justify-center p-0 overflow-hidden rounded-lg shadow-inner">
                            <Image
                              src={image.imageUrl}
                              alt={image.description}
                              width={400}
                              height={400}
                              className="object-cover w-full h-full"
                              data-ai-hint={image.imageHint}
                            />
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="-left-4 sm:-left-12" />
                <CarouselNext className="-right-4 sm:-right-12" />
              </Carousel>
              <Button onClick={onFinished} className="mt-8">
                <Heart className="mr-2 h-4 w-4 fill-current" /> I love you!
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
