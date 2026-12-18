import { useState } from "react";
import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronRight, Code2, Loader2, Search } from "lucide-react";
import Navbar from "../components/Navbar";
import { PROBLEMS } from "../data/problems";
import { problemApi } from "../api/problems";
import { getDifficultyBadgeClass } from "../lib/utils";

const PAGE_SIZE = 50;

function ProblemsPage() {
  const builtInProblems = Object.values(PROBLEMS);
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const { data: leetcodeData, isLoading: loadingLeetCode } = useQuery({
    queryKey: ["leetcodeProblems"],
    queryFn: problemApi.getLeetCodeProblems,
    staleTime: 60 * 60 * 1000,
  });

  const leetcodeProblems = leetcodeData?.problems || [];

  // Built-in problems ko top par rakhein aur duplicate slug hatayein
  const builtInIds = new Set(builtInProblems.map((p) => p.id));
  const allProblems = [
    ...builtInProblems,
    ...leetcodeProblems.filter((p) => !builtInIds.has(p.id)),
  ];

  const filteredProblems = allProblems.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty =
      difficultyFilter === "All" || p.difficulty === difficultyFilter;
    return matchesSearch && matchesDifficulty;
  });

  const visibleProblems = filteredProblems.slice(0, visibleCount);

  const easyCount = allProblems.filter((p) => p.difficulty === "Easy").length;
  const mediumCount = allProblems.filter((p) => p.difficulty === "Medium").length;
  const hardCount = allProblems.filter((p) => p.difficulty === "Hard").length;

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* HEADER */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Practice Problems</h1>
            <p className="text-base-content/70">
              {allProblems.length} coding problems (Built-in Auto-Tested + LeetCode 1,000)
            </p>
          </div>

          {/* SEARCH + FILTER */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="input input-bordered flex items-center gap-2 bg-base-100">
              <Search className="size-4 opacity-60" />
              <input
                type="text"
                className="grow"
                placeholder="Search problem..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
              />
            </label>

            <select
              className="select select-bordered bg-base-100"
              value={difficultyFilter}
              onChange={(e) => {
                setDifficultyFilter(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
            >
              <option value="All">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>

        {/* LOADING INDICATOR FOR 1000 LEETCODE QUESTIONS */}
        {loadingLeetCode && (
          <div className="alert bg-base-100 border border-base-300 mb-6">
            <Loader2 className="size-5 animate-spin text-primary" />
            <span>Loading 1,000 LeetCode problems...</span>
          </div>
        )}

        {/* PROBLEMS LIST */}
        <div className="space-y-3">
          {visibleProblems.map((problem) => (
            <Link
              key={problem.id}
              to={`/problem/${problem.id}`}
              className="card bg-base-100 hover:scale-[1.01] transition-transform border border-base-300"
            >
              <div className="card-body py-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Code2 className="size-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-lg font-bold truncate">
                          {problem.number ? `${problem.number}. ` : ""}
                          {problem.title}
                        </h2>
                        <span className={`badge badge-sm ${getDifficultyBadgeClass(problem.difficulty)}`}>
                          {problem.difficulty}
                        </span>
                        {!problem.isLeetCode && (
                          <span className="badge badge-primary badge-outline badge-xs">
                            Auto-Tested
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-base-content/60">{problem.category}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-primary shrink-0 text-sm">
                    <span className="font-medium">Solve</span>
                    <ChevronRight className="size-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* LOAD MORE */}
        {visibleCount < filteredProblems.length && (
          <div className="mt-8 text-center">
            <button
              className="btn btn-primary btn-outline"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            >
              Load More ({filteredProblems.length - visibleCount} remaining)
            </button>
          </div>
        )}

        {/* STATS FOOTER */}
        <div className="mt-12 card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <div className="stats stats-vertical lg:stats-horizontal">
              <div className="stat">
                <div className="stat-title">Total Problems</div>
                <div className="stat-value text-primary">{allProblems.length}</div>
              </div>
              <div className="stat">
                <div className="stat-title">Easy</div>
                <div className="stat-value text-success">{easyCount}</div>
              </div>
              <div className="stat">
                <div className="stat-title">Medium</div>
                <div className="stat-value text-warning">{mediumCount}</div>
              </div>
              <div className="stat">
                <div className="stat-title">Hard</div>
                <div className="stat-value text-error">{hardCount}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProblemsPage;