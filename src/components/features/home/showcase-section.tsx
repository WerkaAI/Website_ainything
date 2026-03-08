"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Shield, Zap, Moon, LayoutTemplate, Code, Sparkles } from "lucide-react";
import { ABTest } from "@/components/mdx/ab-test";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ShowcaseSection() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50" id="showcase">
      <div className="container-spacing px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Zbudowane na solidnych fundamentach
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Nasz szablon to nie tylko wygląd. To kompletny ekosystem gotowy do wdrożenia produkcyjnego. Zobacz, co potrafi.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Feature 1: Dark Mode */}
          <motion.div variants={itemVariants}>
            <Card className="h-full border-emerald-100 dark:border-emerald-900/30 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
              <CardHeader>
                <Moon className="w-10 h-10 text-emerald-500 mb-4" />
                <CardTitle>Dark Mode & Theming</CardTitle>
                <CardDescription>Pełne wsparcie dla trybu ciemnego i jasnego z płynnymi przejściami.</CardDescription>
              </CardHeader>
              <CardContent>
                {mounted && (
                  <Button 
                    variant="outline" 
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="w-full"
                  >
                    Przełącz na tryb {theme === "dark" ? "jasny" : "ciemny"}
                  </Button>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Feature 2: A/B Testing */}
          <motion.div variants={itemVariants}>
            <Card className="h-full border-emerald-100 dark:border-emerald-900/30 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
              <CardHeader>
                <Zap className="w-10 h-10 text-emerald-500 mb-4" />
                <CardTitle>Wbudowane Testy A/B</CardTitle>
                <CardDescription>Eksperymentuj z treścią bezpośrednio w plikach MDX.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-4 rounded-lg bg-slate-100 dark:bg-slate-800 text-sm text-center font-medium">
                  <ABTest 
                    id="showcase-demo"
                    variants={{
                      A: "Wariant A: Krótki i zwięzły komunikat.",
                      B: "Wariant B: Bardziej opisowy komunikat zachęcający do akcji."
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Feature 3: Security */}
          <motion.div variants={itemVariants}>
            <Card className="h-full border-emerald-100 dark:border-emerald-900/30 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
              <CardHeader>
                <Shield className="w-10 h-10 text-emerald-500 mb-4" />
                <CardTitle>Security by Default</CardTitle>
                <CardDescription>Restrykcyjne nagłówki CSP i sanityzacja treści MDX.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-emerald-500" /> Strict Content-Security-Policy</li>
                  <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-emerald-500" /> XSS Protection</li>
                  <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-emerald-500" /> Bezpieczne parsowanie MDX</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Interactive Components Demo */}
        <motion.div 
          className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-slate-800"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <LayoutTemplate className="w-8 h-8 text-emerald-500" />
            <h3 className="text-2xl font-bold">Bogate Komponenty UI</h3>
          </div>

          <Tabs defaultValue="accordion" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="accordion">Accordion</TabsTrigger>
              <TabsTrigger value="animations">Animacje</TabsTrigger>
              <TabsTrigger value="mdx">MDX Support</TabsTrigger>
            </TabsList>
            
            <TabsContent value="accordion" className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Czy ten szablon jest gotowy na produkcję?</AccordionTrigger>
                  <AccordionContent>
                    Tak! Posiada wbudowane mechanizmy bezpieczeństwa (CSP), zoptymalizowane ładowanie obrazów, wsparcie dla SEO i dostępności (a11y).
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Jakie technologie zostały użyte?</AccordionTrigger>
                  <AccordionContent>
                    Next.js 14 (App Router), Tailwind CSS, Framer Motion, Radix UI, React Hook Form, Zod oraz MDX dla treści.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </TabsContent>

            <TabsContent value="animations" className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex flex-col items-center justify-center min-h-[200px]">
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1.2, 1, 1],
                  rotate: [0, 0, 270, 270, 0],
                  borderRadius: ["20%", "20%", "50%", "50%", "20%"],
                }}
                transition={{
                  duration: 2,
                  ease: "easeInOut",
                  times: [0, 0.2, 0.5, 0.8, 1],
                  repeat: Infinity,
                  repeatDelay: 1
                }}
                className="w-24 h-24 bg-emerald-500 shadow-lg shadow-emerald-500/50"
              />
              <p className="mt-8 text-sm text-slate-500">Płynne animacje dzięki Framer Motion</p>
            </TabsContent>

            <TabsContent value="mdx" className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <div className="flex items-start gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 rounded-lg border border-blue-200 dark:border-blue-800">
                <Sparkles className="w-6 h-6 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Komponent Callout</h4>
                  <p className="text-sm">To jest przykład komponentu, którego możesz używać bezpośrednio w plikach Markdown (.mdx). Idealny do wyróżniania ważnych informacji w artykułach i tutorialach.</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
