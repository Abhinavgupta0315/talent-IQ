import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import confetti from "canvas-confetti";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import Navbar from "../components/Navbar";
import ProblemDescription from "../components/ProblemDescription";
import CodeEditorPanel from "../components/CodeEditorPanel";
import OutputPanel from "../components/OutputPanel";
import { PROBLEMS } from "../data/problems";
import { problemApi } from "../api/problems";
import { executeCode } from "../lib/codeRunner";

const normalizeOutput = (output) =>
  output
    .trim()
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .join("\n");

function ProblemPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const builtInProblem = PROBLEMS[id] || null;

  const { data: leetcodeDetail, isLoading, isError } = useQuery({
    queryKey: ["leetcodeProblem", id],
    queryFn: () => problemApi.getProblemBySlug(id),
    enabled: !builtInProblem && !!id,
  });

  const currentProblem = builtInProblem || leetcodeDetail?.problem || null;

  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState(builtInProblem?.starterCode?.javascript || "");
  const [output, setOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (currentProblem?.starterCode?.[selectedLanguage]) {
      setCode(currentProblem.starterCode[selectedLanguage]);
      setOutput(null);
    }
  }, [currentProblem?.id, selectedLanguage]);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setSelectedLanguage(newLang);
    setCode(currentProblem?.starterCode?.[newLang] || "");
    setOutput(null);
  };

  const handleProblemChange = (newProblemId) => {
    navigate(`/problem/${newProblemId}`);
  };

  const handleResetCode = () => {
    setCode(currentProblem?.starterCode?.[selectedLanguage] || "");
    setOutput(null);
  };

  const triggerConfetti = () => {
    confetti({ particleCount: 80, spread: 250, origin: { x: 0.2, y: 0.6 } });
    confetti({ particleCount: 80, spread: 250, origin: { x: 0.8, y: 0.6 } });
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput(null);

    const result = await executeCode(selectedLanguage, code);
    setOutput(result);
    setIsRunning(false);

    if (!result.success) {
      toast.error("Code execution failed!");
      return;
    }

    if (currentProblem?.expectedOutput?.[selectedLanguage]) {
      const expected = normalizeOutput(currentProblem.expectedOutput[selectedLanguage]);
      const actual = normalizeOutput(result.output);

      if (actual === expected) {
        triggerConfetti();
        toast.success("All tests passed! Great job!");
      } else {
        toast.error("Tests failed. Check your output!");
      }
    } else {
      toast.success("Code executed!");
    }
  };

  if (!builtInProblem && isLoading) {
    return (
      <div className="h-screen bg-base-100 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="size-10 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!currentProblem || isError) {
    return (
      <div className="h-screen bg-base-100 flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <h2 className="text-2xl font-bold">Could not load problem</h2>
          <a
            href={`https://leetcode.com/problems/${id}/`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Open Directly on LeetCode
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-base-100 flex flex-col">
      <Navbar />

      <div className="flex-1 min-h-0 grid lg:grid-cols-2">
        <div className="min-h-0 h-full overflow-hidden">
          <ProblemDescription
            problem={currentProblem}
            currentProblemId={currentProblem.id}
            onProblemChange={handleProblemChange}
            allProblems={Object.values(PROBLEMS)}
          />
        </div>

        <div className="min-h-0 h-full flex flex-col">
          <div className="flex-1 min-h-0">
            <CodeEditorPanel
              selectedLanguage={selectedLanguage}
              code={code}
              isRunning={isRunning}
              onLanguageChange={handleLanguageChange}
              onCodeChange={(value) => setCode(value || "")}
              onRunCode={handleRunCode}
              onResetCode={handleResetCode}
            />
          </div>
          <div className="h-56 shrink-0">
            <OutputPanel output={output} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProblemPage;