import React from "react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-music.jpg";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative h-96 rounded-lg overflow-hidden mb-8">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Content */}
      <div className="relative h-full flex items-center px-8">
        <div className="max-w-2xl space-y-6">
          <div className="space-y-2">
            <h1 className="text-6xl font-bold text-foreground leading-tight">
              Play what you
              <span className="block bg-gradient-primary bg-clip-text text-transparent">
                love
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg">
              Discover millions of songs, create playlists, and enjoy premium audio quality 
              with SoundFlow Premium.
            </p>
          </div>
          
          <div className="flex gap-4">
            <Button 
              variant="hero" 
              size="lg" 
              className="text-lg px-8"
              onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            >
              Start listening
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8"
              onClick={() => window.open('https://spotify.com', '_blank')}
            >
              Learn more
            </Button>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse-glow" />
              <span>30 million+ songs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse-glow" />
              <span>Ad-free experience</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse-glow" />
              <span>Offline downloads</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};