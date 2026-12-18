import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import confetti from "canvas-confetti";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import ProblemDescription from "../components/ProblemDescription";
import CodeEditorPanel from "../components/CodeEditorPanel";
import OutputPanel from "../components/OutputPanel";
import { PROBLEMS } from "../data/problems";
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

  const currentProblemId = PROBLEMS[id] ? id : "two-sum";
  const currentProblem = PROBLEMS[currentProblemId];

  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState(currentProblem.starterCode.javascript);
  const [output, setOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setSelectedLanguage(newLang);
    setCode(currentProblem.starterCode[newLang]);
    setOutput(null);
  };

  const handleProblemChange = (newProblemId) => {
    const nextProblem = PROBLEMS[newProblemId];
    if (!nextProblem) return;
    setCode(nextProblem.starterCode[selectedLanguage]);
    setOutput(null);
    navigate(`/problem/${newProblemId}`);
  };

  const handleResetCode = () => {
    setCode(currentProblem.starterCode[selectedLanguage]);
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

    if (result.success) {
      const expected = normalizeOutput(currentProblem.expectedOutput[selectedLanguage]);
      const actual = normalizeOutput(result.output);

      if (actual === expected) {
        triggerConfetti();
        toast.success("All tests passed! Great job!");
      } else {
        toast.error("Tests failed. Check your output!");
      }
    } else {
      toast.error("Code execution failed!");
    }
  };

  return (
    <div className="h-screen bg-base-100 flex flex-col">
      <Navbar />

      <div className="flex-1 min-h-0 grid lg:grid-cols-2">
        {/* LEFT PANEL: PROBLEM DESCRIPTION */}
        <div className="min-h-0 h-full overflow-hidden">
          <ProblemDescription
            problem={currentProblem}
            currentProblemId={currentProblemId}
            onProblemChange={handleProblemChange}
            allProblems={Object.values(PROBLEMS)}
          />
        </div>

        {/* RIGHT PANEL: CODE EDITOR + OUTPUT */}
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