"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-6 text-foreground">
            Welcome to Webild
          </h1>
          <p className="text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
            Your modern web development platform is ready. Start building amazing experiences.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="primary-button px-8 py-3 rounded-lg text-white font-medium hover:scale-105 transition-transform">
              Get Started
            </button>
            <button className="secondary-button px-8 py-3 rounded-lg text-foreground font-medium hover:scale-105 transition-transform">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}