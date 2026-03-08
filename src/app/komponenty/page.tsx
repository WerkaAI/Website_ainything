import { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ABTest } from "@/components/mdx/ab-test";
import { Callout } from "@/components/mdx/callout";
import { LayoutTemplate, Component, FileText, MousePointerClick } from "lucide-react";

export const metadata: Metadata = {
  title: "Katalog Komponentów | Ainything",
  description: "Przegląd dostępnych komponentów UI oraz MDX w szablonie.",
};

export default function ComponentsPage() {
  return (
    <div className="container-spacing py-24">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Katalog Komponentów</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Zbiór gotowych do użycia elementów interfejsu oraz komponentów MDX.
          </p>
        </div>

        <Tabs defaultValue="ui" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-12">
            <TabsTrigger value="ui" className="text-lg py-3">
              <Component className="w-5 h-5 mr-2" />
              Komponenty UI
            </TabsTrigger>
            <TabsTrigger value="mdx" className="text-lg py-3">
              <FileText className="w-5 h-5 mr-2" />
              Komponenty MDX
            </TabsTrigger>
          </TabsList>

          {/* UI Components Tab */}
          <TabsContent value="ui" className="space-y-12">
            
            {/* Buttons */}
            <section>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <MousePointerClick className="w-6 h-6 text-emerald-500" />
                Przyciski (Buttons)
              </h2>
              <Card>
                <CardContent className="p-6 flex flex-wrap gap-4 items-center">
                  <Button variant="default">Domyślny</Button>
                  <Button variant="secondary">Drugorzędny</Button>
                  <Button variant="destructive">Destrukcyjny</Button>
                  <Button variant="outline">Z obrysem</Button>
                  <Button variant="ghost">Duch</Button>
                  <Button variant="link">Link</Button>
                </CardContent>
              </Card>
            </section>

            {/* Forms */}
            <section>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <LayoutTemplate className="w-6 h-6 text-emerald-500" />
                Formularze (Forms)
              </h2>
              <Card>
                <CardContent className="p-6 space-y-6">
                  <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input type="email" id="email" placeholder="jan@kowalski.pl" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="airplane-mode" />
                    <Label htmlFor="airplane-mode">Tryb samolotowy</Label>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Accordion */}
            <section>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <LayoutTemplate className="w-6 h-6 text-emerald-500" />
                Akordeon (Accordion)
              </h2>
              <Card>
                <CardContent className="p-6">
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Czy to jest dostępne (a11y)?</AccordionTrigger>
                      <AccordionContent>
                        Tak. Komponenty Radix UI są w pełni dostępne i wspierają nawigację klawiaturą.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>Czy mogę to ostylować?</AccordionTrigger>
                      <AccordionContent>
                        Oczywiście. Używamy Tailwind CSS, więc możesz łatwo nadpisać style za pomocą klas.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </section>

          </TabsContent>

          {/* MDX Components Tab */}
          <TabsContent value="mdx" className="space-y-12">
            
            {/* Callout */}
            <section>
              <h2 className="text-2xl font-semibold mb-6">Callout</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Służy do wyróżniania ważnych informacji w tekście.
              </p>
              <div className="space-y-4">
                <Callout type="info" title="Informacja">
                  To jest standardowy komunikat informacyjny.
                </Callout>
                <Callout type="warning" title="Uwaga">
                  Zwróć uwagę na ten ważny szczegół przed kontynuacją.
                </Callout>
                <Callout type="warning" title="Błąd">
                  Wystąpił krytyczny błąd podczas wykonywania operacji.
                </Callout>
              </div>
            </section>

            {/* AB Test */}
            <section>
              <h2 className="text-2xl font-semibold mb-6">A/B Test</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Pozwala na serwowanie różnych wariantów treści dla użytkowników. Wybór jest zapisywany w localStorage.
              </p>
              <Card>
                <CardContent className="p-6">
                  <ABTest 
                    id="catalog-demo"
                    variants={{
                      A: <div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 rounded-lg border border-blue-200 dark:border-blue-800">Wariant A: Widzisz niebieski komunikat.</div>,
                      B: <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-200 rounded-lg border border-emerald-200 dark:border-emerald-800">Wariant B: Widzisz zielony komunikat.</div>
                    }}
                  />
                </CardContent>
              </Card>
            </section>

          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}