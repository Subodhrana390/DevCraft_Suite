"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const codeSnippets = [
  "import { LangGraph } from 'langgraph';",
  "import { ChatOpenAI } from 'langchain/chat_models';",
  "const agent = new CrewAI({ role: 'support' });",
  "await pinecone.index('knowledge-base').upsert(vectors);",
  "export default async function handler(req, res) {",
  "const embeddings = new OpenAIEmbeddings({ model: 'text-embedding-3-small' });",
  "const { data } = await supabase.from('projects').select('*');",
  "model: 'claude-sonnet-4-6',",
  "graph.addNode('research', researchAgent);",
  "const chain = RunnableSequence.from([retriever, prompt, llm]);",
  "await prisma.milestone.update({ where: { id }, data: { status: 'complete' } });",
  "const router = createRouter<NextApiRequest, NextApiResponse>();"
];

// Repeat snippets to form a substantial block of code text
const repeatedSnippets = [
  ...codeSnippets,
  ...codeSnippets,
  ...codeSnippets,
  ...codeSnippets
];

export const AmbientCodeLayer: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [durations, setDurations] = useState({ a: 0, b: 0 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (contentRef.current) {
      const height = contentRef.current.offsetHeight;
      if (height > 0) {
        // Duration = Height / Speed (Speed A = 18px/s, Speed B = 12.6px/s)
        setDurations({
          a: height / 18,
          b: height / 12.6
        });
      }
    }
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden ambient-layer select-none pointer-events-none opacity-[0.18] lg:group-hover:opacity-[0.24] transition-opacity duration-[400ms] ease-out z-0">
      <div className="flex justify-center gap-16 h-full max-w-[1024px] mx-auto px-6">
        
        {/* Column A (Scrolls at 18px/s) */}
        <div className="w-[480px] h-full overflow-hidden relative">
          <div
            className="flex flex-col gap-4 font-mono text-[12px] leading-[1.8] text-primary-dev/30 select-none will-change-transform"
            style={{
              animationName: durations.a > 0 && !reducedMotion ? "terminal-scroll" : "none",
              animationDuration: durations.a > 0 && !reducedMotion ? `${durations.a}s` : "0s",
              animationTimingFunction: "linear",
              animationIterationCount: "infinite",
              animationPlayState: reducedMotion ? "paused" : "running"
            }}
          >
            {/* Measuring Container */}
            <div ref={contentRef} className="flex flex-col gap-4">
              {repeatedSnippets.map((snippet, idx) => (
                <div key={`col-a-1-${idx}`} className="whitespace-pre text-left">
                  {snippet}
                </div>
              ))}
            </div>
            {/* Duplicated Block for seamless loop */}
            <div className="flex flex-col gap-4">
              {repeatedSnippets.map((snippet, idx) => (
                <div key={`col-a-2-${idx}`} className="whitespace-pre text-left">
                  {snippet}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Column B (Scrolls at 12.6px/s - 0.7x speed of Column A) */}
        <div className="w-[480px] h-full overflow-hidden relative">
          <div
            className="flex flex-col gap-4 font-mono text-[12px] leading-[1.8] text-primary-dev/30 select-none will-change-transform"
            style={{
              animationName: durations.b > 0 && !reducedMotion ? "terminal-scroll" : "none",
              animationDuration: durations.b > 0 && !reducedMotion ? `${durations.b}s` : "0s",
              animationTimingFunction: "linear",
              animationIterationCount: "infinite",
              animationPlayState: reducedMotion ? "paused" : "running"
            }}
          >
            {/* Block 1 */}
            <div className="flex flex-col gap-4">
              {repeatedSnippets.map((snippet, idx) => (
                <div key={`col-b-1-${idx}`} className="whitespace-pre text-left">
                  {snippet}
                </div>
              ))}
            </div>
            {/* Duplicated Block 2 for seamless loop */}
            <div className="flex flex-col gap-4">
              {repeatedSnippets.map((snippet, idx) => (
                <div key={`col-b-2-${idx}`} className="whitespace-pre text-left">
                  {snippet}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AmbientCodeLayer;
