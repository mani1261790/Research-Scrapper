"use client"

import { SlideDeck, SlideTitle, SlideSubtitle, SlideList } from "@/components/slide-deck"
import { motion } from "framer-motion"
import { Brain, Database, Layout, Search, Zap, Code, FileText, Smartphone, Lock, Globe, Server, ArrowRight } from "lucide-react"

export default function PresentationPage() {
    const slides = [
        // Slide 1: Cinematic Title
        <div key="1" className="h-full flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black" />
            <motion.div
                initial={{ opacity: 0, letterSpacing: "1em" }}
                animate={{ opacity: 1, letterSpacing: "0.2em" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-sm md:text-xl text-blue-400 uppercase tracking-[0.2em] font-mono mb-4 z-10"
            >
                Knowledge Curation Engine
            </motion.div>
            <SlideTitle className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/50 z-10 text-center leading-tight">
                RESEARCH<br />SCRAPPER
            </SlideTitle>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="mt-8 px-6 py-2 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm text-gray-400 text-sm font-mono z-10"
            >
                v1.0.0 // PRODUCTION_READY
            </motion.div>
            {/* Background Texture */}
            <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>,

        // Slide 2: The Core Conflict (High Impact Text)
        <div key="2" className="h-full flex flex-col justify-center px-8 md:px-24">
            <div className="border-l-4 border-red-500 pl-8 md:pl-16">
                <motion.h2
                    className="text-4xl md:text-7xl font-bold text-white mb-8 leading-tight"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    The modern engineer is <span className="text-red-500">drowning</span> in tabs.
                </motion.h2>
                <motion.p
                    className="text-xl md:text-3xl text-gray-400 font-light"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Information is abundant.<br />
                    Knowledge is scarce.
                </motion.p>
            </div>
        </div>,

        // Slide 3: The Concept (Pipeline Viz)
        <div key="3" className="h-full flex flex-col justify-center items-center">
            <SlideTitle>The Pipeline</SlideTitle>
            <div className="flex flex-col md:flex-row gap-4 items-center mt-12">
                {[
                    { label: "Raw URL", icon: Globe, color: "text-gray-400" },
                    { label: "Extraction", icon: Code, color: "text-blue-400" },
                    { label: "Synthesis", icon: Brain, color: "text-purple-400" },
                    { label: "Knowledge", icon: Database, color: "text-green-400" },
                ].map((step, i) => (
                    <div key={i} className="flex items-center">
                        <motion.div
                            className="flex flex-col items-center bg-gray-900 border border-gray-800 p-8 rounded-2xl w-48 h-48 justify-center gap-4 hover:bg-gray-800 transition-colors"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: i * 0.2 }}
                        >
                            <step.icon className={`w-12 h-12 ${step.color}`} />
                            <span className="font-bold text-lg">{step.label}</span>
                        </motion.div>
                        {i < 3 && (
                            <motion.div
                                initial={{ width: 0, opacity: 0 }}
                                animate={{ width: "auto", opacity: 1 }}
                                transition={{ delay: i * 0.2 + 0.1 }}
                                className="px-4 text-gray-600 hidden md:block"
                            >
                                <ArrowRight className="w-8 h-8" />
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>
        </div>,

        // Slide 4: Demo Context (Bento Grid)
        <div key="4" className="h-full p-8 md:p-16">
            <SlideTitle>The Interface</SlideTitle>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-3/4 mt-8">
                {/* Main Feature */}
                <motion.div
                    className="md:col-span-2 bg-slate-900 rounded-3xl p-8 border border-slate-800 relative overflow-hidden group"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                >
                    <div className="absolute top-8 left-8 z-10">
                        <h3 className="text-2xl font-bold text-white mb-2">Split-Pane Editor</h3>
                        <p className="text-gray-400">AI Draft on the left.<br />Your Polish on the right.</p>
                    </div>
                    {/* Abstract UI representation */}
                    <div className="absolute right-0 bottom-0 w-3/4 h-3/4 bg-slate-800 rounded-tl-2xl border-t border-l border-slate-700 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                        <div className="h-full w-full bg-slate-900 rounded mb-2 animate-pulse" />
                    </div>
                </motion.div>

                {/* Secondary Feature 1 */}
                <motion.div
                    className="bg-slate-900 rounded-3xl p-8 border border-slate-800 flex flex-col justify-end"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                >
                    <Layout className="w-12 h-12 text-blue-500 mb-4" />
                    <h3 className="text-xl font-bold text-white">Distraction Free</h3>
                    <p className="text-gray-500 text-sm">Deep Dark Mode</p>
                </motion.div>

                {/* Secondary Feature 2 */}
                <motion.div
                    className="bg-slate-900 rounded-3xl p-8 border border-slate-800 flex flex-col justify-end"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <Zap className="w-12 h-12 text-yellow-500 mb-4" />
                    <h3 className="text-xl font-bold text-white">Real-time</h3>
                    <p className="text-gray-500 text-sm">3s Processing Time</p>
                </motion.div>

                {/* Secondary Feature 3 */}
                <motion.div
                    className="md:col-span-2 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-3xl p-8 border border-blue-500/20 flex flex-row items-center justify-between"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-1">Markdown Native</h3>
                        <p className="text-gray-400">Copy-paste compatibility with Obsidian & Notion.</p>
                    </div>
                    <FileText className="w-16 h-16 text-white/20" />
                </motion.div>
            </div>
        </div>,

        // Slide 5: System Architecture (Trace)
        <div key="5" className="h-full flex flex-col justify-center px-4">
            <div className="max-w-6xl mx-auto w-full">
                <div className="flex items-end justify-between mb-8 border-b border-gray-800 pb-4">
                    <h2 className="text-5xl font-bold text-white">Request Lifecycle</h2>
                    <span className="font-mono text-gray-500">Trace ID: <span className="text-blue-500">req_01j7...</span></span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Swimlane Diagram Representation */}
                    <div className="space-y-4 font-mono text-sm">
                        <div className="flex items-center gap-4">
                            <div className="w-24 text-right text-gray-500">0ms</div>
                            <div className="flex-1 bg-gray-900 border border-gray-700 p-3 rounded text-blue-300">
                                Client POST /api/scrape
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-24 text-right text-gray-500 line-through decoration-red-500">20ms</div>
                            <div className="flex-1 border-l-2 border-dashed border-gray-800 pl-4 py-2 text-gray-400">
                                [Middleware] Rate Limit Check (Redis)
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-24 text-right text-gray-500">45ms</div>
                            <div className="flex-1 bg-gray-900 border border-gray-700 p-3 rounded text-green-300">
                                JSDOM.fromURL(target)
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-24 text-right text-gray-500">150ms</div>
                            <div className="flex-1 bg-gray-900 border border-gray-700 p-3 rounded text-yellow-300">
                                Readability.parse() // DOM Walking
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-24 text-right text-gray-500">180ms</div>
                            <div className="flex-1 bg-gray-900 border border-gray-700 p-3 rounded text-purple-300 animate-pulse">
                                OpenAI ChatCompletion (stream: false)
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-24 text-right text-gray-500">2400ms</div>
                            <div className="flex-1 bg-gray-900 border border-gray-700 p-3 rounded text-orange-300">
                                Supabase.from('scraps').insert()
                            </div>
                        </div>
                    </div>

                    {/* Technical Stats */}
                    <div className="bg-gray-900 rounded-xl p-8 border border-gray-800">
                        <h3 className="text-xl font-bold text-white mb-6">Performance Constraints</h3>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-gray-400 mb-1">Context Window</div>
                                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[12%]" />
                                </div>
                                <div className="text-xs text-right text-gray-500 mt-1">15k / 128k Tokens</div>
                            </div>
                            <div>
                                <div className="flex justify-between text-gray-400 mb-1">Cold Start Latency</div>
                                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-yellow-500 w-[40%]" />
                                </div>
                                <div className="text-xs text-right text-gray-500 mt-1">~600ms (Vercel Node.js)</div>
                            </div>
                            <div className="p-4 bg-black rounded border border-gray-700 font-mono text-xs text-green-400">
                                DOM Strategy: <br />
                                Running aggressive heuristics to remove &lt;nav&gt;, &lt;footer&gt;, and &lt;script&gt; before LLM ingestion saves ~60% tokens.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>,

        // Slide 6: LLM Engineering (Schema First)
        <div key="6" className="h-full flex flex-col justify-center px-8 md:px-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <SlideTitle>Deterministic AI</SlideTitle>
                    <p className="text-xl text-gray-400 mb-8">
                        We don't "chat" with the model.<br />
                        We treat it as a <span className="text-white font-bold">Transformation Layer</span> using strict schema enforcement.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-4 text-gray-300">
                            <div className="p-2 bg-blue-500/10 rounded text-blue-400"><Code className="w-6 h-6" /></div>
                            <div>
                                <strong className="block text-white">JSON Mode</strong>
                                <span className="text-sm">Guarantees syntactically valid JSON output.</span>
                            </div>
                        </li>
                        <li className="flex items-center gap-4 text-gray-300">
                            <div className="p-2 bg-green-500/10 rounded text-green-400"><Server className="w-6 h-6" /></div>
                            <div>
                                <strong className="block text-white">Zod Validation</strong>
                                <span className="text-sm">Runtime type checking on the edge.</span>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="bg-[#0d1117] border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
                    <div className="flex items-center px-4 py-2 border-b border-gray-800 bg-[#010409]">
                        <div className="w-3 h-3 rounded-full bg-red-500 mr-2" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <div className="ml-auto text-xs text-gray-500 font-mono">schema.ts</div>
                    </div>
                    <div className="p-6 overflow-x-auto">
                        <pre className="text-xs font-mono leading-relaxed">
                            <span className="text-red-400">const</span> <span className="text-purple-400">ScrapSchema</span> = <span className="text-yellow-400">z</span>.<span className="text-blue-400">object</span>({'{'}
                            <span className="text-blue-300">title</span>: <span className="text-yellow-400">z</span>.<span className="text-blue-400">string</span>().<span className="text-blue-400">min</span>(1),
                            <span className="text-blue-300">summary</span>: <span className="text-yellow-400">z</span>.<span className="text-blue-400">string</span>().<span className="text-blue-400">max</span>(200),
                            <span className="text-blue-300">tags</span>: <span className="text-yellow-400">z</span>.<span className="text-blue-400">array</span>(<span className="text-yellow-400">z</span>.<span className="text-blue-400">string</span>()).<span className="text-blue-400">max</span>(5),
                            <span className="text-blue-300">content</span>: <span className="text-yellow-400">z</span>.<span className="text-blue-400">string</span>(), <span className="text-gray-500">// Markdown</span>
                            <span className="text-blue-300">metadata</span>: <span className="text-yellow-400">z</span>.<span className="text-blue-400">object</span>({'{'}
                            <span className="text-blue-300">confidence</span>: <span className="text-yellow-400">z</span>.<span className="text-blue-400">number</span>(),
                            <span className="text-blue-300">tokens</span>: <span className="text-yellow-400">z</span>.<span className="text-blue-400">number</span>()
                            {'}'})
                            {'}'});
                        </pre>
                    </div>
                </div>
            </div>
        </div>,

        // Slide 7: Database Strategy (Postgres Hardcore)
        <div key="7" className="h-full flex items-center justify-center p-8 text-center md:text-left">
            <div className="max-w-6xl w-full">
                <SlideTitle className="mb-12">Persistence Layer</SlideTitle>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Column 1: Schema */}
                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                        <div className="text-blue-400 font-mono text-xs mb-4">SQL Definition</div>
                        <pre className="text-xs text-gray-300 font-mono text-left whitespace-pre-wrap">
                            CREATE TABLE scraps (
                            id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
                            <span className="text-purple-400">tags text[]</span> NOT NULL DEFAULT '{ }',
                            content_vector vector(1536),
                            metadata jsonb DEFAULT '{ }'::jsonb
                            );

                            <span className="text-gray-500">-- GIN Index for Tag Search --</span>
                            CREATE INDEX idx_tags ON scraps USING GIN (tags);
                        </pre>
                    </div>

                    {/* Column 2: RLS */}
                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                        <div className="text-red-400 font-mono text-xs mb-4">RLS Policy (Zero Trust)</div>
                        <pre className="text-xs text-gray-300 font-mono text-left whitespace-pre-wrap">
                            ALTER TABLE scraps ENABLE ROW LEVEL SECURITY;

                            CREATE POLICY "Owner Access"
                            ON scraps
                            FOR ALL
                            USING (
                            <span className="text-yellow-400">auth.uid()</span> = user_id
                            );
                        </pre>
                    </div>

                    {/* Column 3: The Why */}
                    <div className="flex flex-col justify-center space-y-4">
                        <h3 className="text-2xl font-bold text-white">Why Postgres?</h3>
                        <ul className="space-y-3">
                            <li className="p-3 bg-gray-900 rounded border border-gray-800 text-gray-400 text-sm">
                                <strong className="text-white block mb-1">ACID Compliance</strong>
                                Critical for reliable knowledge storage vs. eventual consistency of NoSQL.
                            </li>
                            <li className="p-3 bg-gray-900 rounded border border-gray-800 text-gray-400 text-sm">
                                <strong className="text-white block mb-1">Vector Extensions</strong>
                                <code className="bg-black px-1 rounded">pgvector</code> allows us to colocate embeddings with data. No Pinecone required.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>,

        // Slide 8: Future
        <div key="8" className="h-full flex flex-col justify-center items-center text-center">
            <h2 className="text-gray-500 tracking-widest uppercase mb-12 font-mono">Roadmap</h2>
            <div className="flex flex-col md:flex-row gap-8">
                {[
                    { name: "Vector Search", desc: "RAG Semantic Retrieval" },
                    { name: "Multi-Modal", desc: "PDF Chart Analysis" },
                    { name: "Extension", desc: "1-Click Capture" }
                ].map((item, i) => (
                    <div key={i} className="group">
                        <div className="w-64 h-64 border border-gray-800 rounded-full flex flex-col items-center justify-center bg-black group-hover:bg-white/5 transition-colors duration-500 relative">
                            <div className="absolute inset-0 border border-gray-800 rounded-full scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-700" />
                            <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                            <p className="text-gray-500 text-sm">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>,

        // Slide 9: End
        <div key="9" className="h-full flex flex-col items-center justify-center bg-black">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="text-center"
            >
                <div className="w-24 h-24 bg-white rounded-full mx-auto mb-8 animate-pulse" />
                <h1 className="text-6xl md:text-8xl font-black text-white mb-6">
                    START<br />KNOWING.
                </h1>
                <p className="text-gray-500 font-mono">localhost:3000</p>
            </motion.div>
        </div>
    ]

    return <SlideDeck slides={slides} />
}
