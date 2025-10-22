 'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { tabContent } from '@/lib/data';

export function TabsWidget() {
  const [activeTab, setActiveTab] = useState('about-me');

  const tabVariants = {
    inactive: {
      opacity: 0.7,
      scale: 0.98,
    },
    active: {
      opacity: 1,
      scale: 1,
    },
  };

  const contentVariants = {
    initial: {
      opacity: 0,
      y: 10,
    },
    animate: {
      opacity: 1,
      y: 0,
    },
    exit: {
      opacity: 0,
      y: -10,
    },
  };

  return (
    <Card className="w-full bg-[#2A2A2A] border-0 shadow-2xl shadow-black/20 rounded-[24px] p-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full" id="main-tabs">
        <TabsList className="grid w-full grid-cols-3 bg-transparent p-0 h-12 gap-3 mb-6">
          {Object.entries(tabContent).map(([key, content]) => (
            <TabsTrigger
              key={key}
              value={key}
              className="relative rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 data-[state=active]:bg-[#EAEAEA] data-[state=active]:text-[#1E1E1E] data-[state=inactive]:text-[#B5B5B5] data-[state=inactive]:border data-[state=inactive]:border-[#404040] data-[state=inactive]:bg-transparent hover:bg-[#404040]/50 focus-visible:ring-2 focus-visible:ring-[#EAEAEA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#2A2A2A]"
              asChild
            >
              <motion.button
                variants={tabVariants}
                initial="inactive"
                animate={activeTab === key ? "active" : "inactive"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              >
                {content.title}
              </motion.button>
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="relative">
          <AnimatePresence mode="wait">
            {Object.entries(tabContent).map(([key, content]) => (
              activeTab === key && (
                <motion.div
                  key={key}
                  variants={contentVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  <TabsContent value={key} className="mt-0">
                    <ScrollArea className="h-[240px] w-full pr-4 custom-scrollbar">
                      <div className="space-y-4">
                        <div className="text-[#EAEAEA] text-sm leading-relaxed whitespace-pre-line">
                          {content.content}
                        </div>
                      </div>
                    </ScrollArea>
                  </TabsContent>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
      </Tabs>
    </Card>
  );
}
