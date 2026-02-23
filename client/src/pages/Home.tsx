import React, { useState } from "react";
import { useCreateReflection } from "@/hooks/use-reflections";
import { AmbientBackground } from "@/components/AmbientBackground";
import { Sparkles, Brain, ArrowRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [content, setContent] = useState("");
  const createReflection = useCreateReflection();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim().length < 20) return;
    createReflection.mutate({ content });
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <AmbientBackground />
      
      <div className="flex-1 flex flex-col justify-center items-center p-6 w-full max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-10 w-full"
        >
          <div className="inline-flex items-center justify-center p-2 mb-6 rounded-2xl bg-white/50 dark:bg-white/5 backdrop-blur-md border border-white/20 shadow-sm">
            <Sparkles className="w-5 h-5 text-primary mr-2" />
            <span className="text-sm font-semibold tracking-wide uppercase text-primary">AI Career Guide</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
            Discover your <span className="text-gradient">Ikigai</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Don't know what to do next? Spill your thoughts below. Tell us what you love, what you're good at, and what changes you want to see in the world. We'll map your path.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="w-full"
        >
          <form onSubmit={handleSubmit} className="relative group">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary via-secondary to-accent opacity-20 group-hover:opacity-40 transition-opacity duration-500 blur-md"></div>
            
            <div className="relative glass-card rounded-3xl p-2 sm:p-4 transition-all duration-300 focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary/50">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="I really love drawing and making digital art. I'm always the one organizing my friends' schedules. I worry a lot about climate change and fast fashion..."
                className="w-full h-48 sm:h-64 p-4 sm:p-6 text-base sm:text-lg bg-transparent border-none resize-none focus:ring-0 text-foreground placeholder:text-muted-foreground/60 font-medium leading-relaxed"
                disabled={createReflection.isPending}
              />
              
              <div className="flex flex-col sm:flex-row justify-between items-center px-4 pb-4 gap-4">
                <div className="text-sm text-muted-foreground/80 font-medium flex items-center">
                  <Brain className="w-4 h-4 mr-2" />
                  {content.length < 20 ? (
                    <span className="text-destructive/80">Keep typing... (min 20 chars)</span>
                  ) : (
                    <span className="text-primary">Ready to analyze!</span>
                  )}
                </div>
                
                <button
                  type="submit"
                  disabled={content.length < 20 || createReflection.isPending}
                  className="w-full sm:w-auto flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-primary to-accent shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-none transition-all duration-300"
                >
                  <AnimatePresence mode="wait">
                    {createReflection.isPending ? (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center"
                      >
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Generating Path...
                      </motion.div>
                    ) : (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center"
                      >
                        Map My Future
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
