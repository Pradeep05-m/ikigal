import React, { useEffect } from "react";
import { useRoute } from "wouter";
import { useReflection } from "@/hooks/use-reflections";
import { AmbientBackground } from "@/components/AmbientBackground";
import { TagList } from "@/components/TagList";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { 
  Heart, 
  Star, 
  Compass, 
  User, 
  Globe2, 
  Briefcase, 
  ChevronRight,
  TrendingUp,
  ArrowLeft
} from "lucide-react";
import { Link } from "wouter";

// Container animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function Result() {
  const [, params] = useRoute("/result/:id");
  const id = params?.id ? parseInt(params.id, 10) : 0;
  
  const { data: reflection, isLoading, error } = useReflection(id);

  useEffect(() => {
    if (reflection && !isLoading) {
      // Trigger a nice, subtle confetti explosion on load
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#a855f7', '#ec4899', '#06b6d4']
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#a855f7', '#ec4899', '#06b6d4']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [reflection, isLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 relative">
        <AmbientBackground />
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
          <div className="w-24 h-24 border-4 border-primary/30 border-t-primary rounded-full animate-spin relative z-10" />
        </div>
        <h2 className="mt-8 text-2xl font-display font-bold text-foreground">Mapping your potential...</h2>
        <p className="text-muted-foreground mt-2">Our AI is connecting the dots.</p>
      </div>
    );
  }

  if (error || !reflection) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 relative">
        <AmbientBackground />
        <div className="glass-card p-10 rounded-3xl text-center max-w-md">
          <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-6">
            <Compass className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-display font-bold mb-4">We lost the map</h2>
          <p className="text-muted-foreground mb-8">We couldn't find your reflection. It might have gotten lost in the cloud.</p>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl font-bold bg-primary text-primary-foreground hover:-translate-y-1 transition-transform">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Start Over
          </Link>
        </div>
      </div>
    );
  }

  const { result } = reflection;

  return (
    <div className="min-h-screen flex flex-col relative pb-24">
      <AmbientBackground />
      
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20">
        
        {/* Navigation / Header */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link href="/" className="inline-flex items-center text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors group">
            <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
        </motion.div>

        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center sm:text-left"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Your <span className="text-gradient">Ikigai</span> Map
          </h1>
          <div className="glass-card inline-block p-6 rounded-2xl border-l-4 border-l-primary max-w-3xl">
            <p className="text-lg sm:text-xl font-medium text-foreground/90 leading-relaxed italic">
              "{result.encouragement_message}"
            </p>
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          
          {/* LEFT COLUMN: Profile & Elements */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Passion Themes */}
            <motion.div variants={itemVariants} className="glass-card p-6 rounded-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 text-primary rounded-xl">
                  <Heart className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg">Passions</h3>
              </div>
              <TagList items={result.passion_themes} color="primary" />
            </motion.div>

            {/* Strengths */}
            <motion.div variants={itemVariants} className="glass-card p-6 rounded-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-secondary/10 text-secondary rounded-xl">
                  <Star className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg">Strengths</h3>
              </div>
              <TagList items={result.strengths} color="secondary" />
            </motion.div>

            {/* Values & Traits Combined */}
            <motion.div variants={itemVariants} className="glass-card p-6 rounded-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-accent/10 text-accent rounded-xl">
                  <User className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg">Who You Are</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Values</span>
                  <TagList items={result.values} color="accent" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Personality</span>
                  <TagList items={result.personality_traits} color="accent" />
                </div>
              </div>
            </motion.div>

            {/* The World's Needs */}
            <motion.div variants={itemVariants} className="glass-card p-6 rounded-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-500/10 text-green-500 rounded-xl">
                  <Globe2 className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg">Causes You Care About</h3>
              </div>
              <TagList items={result.problems_they_care_about} color="green" />
            </motion.div>

          </div>

          {/* RIGHT COLUMN: Careers */}
          <div className="lg:col-span-8 space-y-8">
            
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-2">
              <Briefcase className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-display font-bold">Recommended Paths</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {result.ikigai_mapping.possible_career_paths.map((career, idx) => (
                <motion.div 
                  key={idx}
                  variants={itemVariants}
                  className="group relative h-full flex flex-col"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-b from-primary/30 to-transparent rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
                  <div className="relative h-full glass-card p-6 sm:p-8 rounded-[2rem] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col bg-white/60 dark:bg-black/60">
                    
                    <h3 className="text-2xl font-bold font-display mb-3 group-hover:text-primary transition-colors">
                      {career.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                      {career.why_it_matches}
                    </p>

                    <div className="space-y-4 mt-auto">
                      <div>
                        <span className="text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-2 block flex items-center">
                          <Star className="w-3 h-3 mr-1" /> Core Skills
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {career.skills_required.map((skill, sIdx) => (
                            <span key={sIdx} className="px-2.5 py-1 text-xs font-medium bg-background border border-border rounded-lg text-foreground/80">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border/50">
                        <span className="text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-2 block flex items-center">
                          <TrendingUp className="w-3 h-3 mr-1" /> Outlook
                        </span>
                        <p className="text-sm font-medium text-foreground">
                          {career.future_growth_outlook}
                        </p>
                      </div>
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>

            {/* Ikigai Intersection Breakdown */}
            <motion.div variants={itemVariants} className="mt-12 glass-card p-8 rounded-[2rem] bg-gradient-to-br from-white/80 to-white/40 dark:from-black/60 dark:to-black/30">
              <h3 className="text-2xl font-display font-bold mb-6 text-center">Your Intersections</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-2">What You Love</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {result.ikigai_mapping.what_you_love.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="text-center p-4 border-t md:border-t-0 md:border-l border-border/50">
                  <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-2">What You're Good At</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {result.ikigai_mapping.what_you_are_good_at.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="text-center p-4 border-t md:border-t-0 md:border-l border-border/50">
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-2">What the World Needs</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {result.ikigai_mapping.what_the_world_needs.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
