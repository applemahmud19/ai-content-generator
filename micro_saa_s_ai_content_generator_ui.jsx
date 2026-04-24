import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Loader2, FileText, User } from "lucide-react";
import { motion } from "framer-motion";

export default function App() {
  const [activeTab, setActiveTab] = useState("bio");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = () => {
    setLoading(true);
    setOutput("");

    setTimeout(() => {
      if (activeTab === "bio") {
        setOutput(`Professional Facebook Bio for: ${input}`);
      } else {
        setOutput(`Product Description for: ${input}`);
      }
      setLoading(false);
    }, 1500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div className="flex h-screen bg-[#0B1C2C] text-white">
      {/* Sidebar */}
      <div className="w-64 bg-[#0F2538] p-6 flex flex-col gap-6">
        <h1 className="text-xl font-semibold">AI Generator</h1>

        <button
          onClick={() => setActiveTab("bio")}
          className={`flex items-center gap-3 p-3 rounded-lg transition ${
            activeTab === "bio" ? "bg-[#1E3A5F]" : "hover:bg-[#1A2E44]"
          }`}
        >
          <User size={18} /> Facebook Bio
        </button>

        <button
          onClick={() => setActiveTab("product")}
          className={`flex items-center gap-3 p-3 rounded-lg transition ${
            activeTab === "product"
              ? "bg-[#1E3A5F]"
              : "hover:bg-[#1A2E44]"
          }`}
        >
          <FileText size={18} /> Product Description
        </button>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex items-center justify-center p-10">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-2xl"
        >
          <Card className="bg-[#F8FAFC] text-black rounded-2xl shadow-lg">
            <CardContent className="p-8 space-y-6">
              <h2 className="text-2xl font-semibold text-center">
                {activeTab === "bio"
                  ? "Facebook Bio Generator"
                  : "Product Description Generator"}
              </h2>

              <Input
                placeholder={
                  activeTab === "bio"
                    ? "Enter your name, niche, or keywords..."
                    : "Enter product name or details..."
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="bg-white"
              />

              <Button
                onClick={handleGenerate}
                className="w-full bg-[#0B1C2C] hover:bg-[#1E3A5F] text-white"
              >
                {loading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  "Generate"
                )}
              </Button>

              <div className="relative">
                {loading ? (
                  <div className="animate-pulse space-y-2">
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-300 rounded w-full"></div>
                    <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                  </div>
                ) : (
                  <Textarea
                    value={output}
                    readOnly
                    placeholder="Generated content will appear here..."
                    className="bg-white min-h-[120px]"
                  />
                )}

                {output && (
                  <button
                    onClick={handleCopy}
                    className="absolute top-2 right-2 text-gray-500 hover:text-black"
                  >
                    <Copy size={18} />
                  </button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
