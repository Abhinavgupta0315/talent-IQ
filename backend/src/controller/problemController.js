let cachedProblems = null;
let lastFetchedAt = 0;
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

const problemDetailCache = new Map();

const DIFFICULTY_MAP = {
  1: "Easy",
  2: "Medium",
  3: "Hard",
};

export async function getLeetCodeProblems(req, res) {
  try {
    const now = Date.now();
    if (cachedProblems && now - lastFetchedAt < CACHE_TTL_MS) {
      return res.status(200).json({ problems: cachedProblems });
    }

    const response = await fetch("https://leetcode.com/api/problems/all/", {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Referer: "https://leetcode.com",
      },
    });

    if (!response.ok) {
      throw new Error(`LeetCode API responded with ${response.status}`);
    }

    const data = await response.json();
    const pairs = data.stat_status_pairs || [];

    const problems = pairs
      .filter((item) => !item.paid_only && item.stat?.question__title_slug)
      .map((item) => ({
        number: item.stat.frontend_question_id,
        id: item.stat.question__title_slug,
        title: item.stat.question__title,
        difficulty: DIFFICULTY_MAP[item.difficulty?.level] || "Easy",
        category: `LeetCode #${item.stat.frontend_question_id}`,
        isLeetCode: true,
      }))
      .sort((a, b) => a.number - b.number)
      .slice(0, 1000);

    cachedProblems = problems;
    lastFetchedAt = now;

    res.status(200).json({ problems });
  } catch (error) {
    console.error("Error fetching LeetCode problems:", error.message);
    res.status(200).json({ problems: cachedProblems || [] });
  }
}

export async function getLeetCodeProblemBySlug(req, res) {
  try {
    const { slug } = req.params;

    if (problemDetailCache.has(slug)) {
      return res.status(200).json({ problem: problemDetailCache.get(slug) });
    }

    const query = `
      query questionData($titleSlug: String!) {
        question(titleSlug: $titleSlug) {
          questionFrontendId
          title
          titleSlug
          content
          difficulty
          topicTags {
            name
          }
          codeSnippets {
            langSlug
            code
          }
        }
      }
    `;

    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({
        operationName: "questionData",
        variables: { titleSlug: slug },
        query,
      }),
    });

    if (!response.ok) {
      return res.status(502).json({ message: "Failed to fetch problem details from LeetCode" });
    }

    const json = await response.json();
    const q = json.data?.question;

    if (!q) {
      return res.status(404).json({ message: "Problem not found" });
    }

    const findSnippet = (langSlugs, fallback) =>
      q.codeSnippets?.find((s) => langSlugs.includes(s.langSlug))?.code || fallback;

    const formatted = {
      id: q.titleSlug,
      number: q.questionFrontendId,
      title: `${q.questionFrontendId}. ${q.title}`,
      difficulty: q.difficulty || "Medium",
      category: q.topicTags?.map((t) => t.name).join(" • ") || "Algorithm",
      htmlContent: q.content || "",
      isLeetCode: true,
      leetcodeUrl: `https://leetcode.com/problems/${q.titleSlug}/`,
      starterCode: {
        javascript: `${findSnippet(["javascript"], "// Write your JavaScript solution here")}\n\n// Add console.log(...) calls below to test your code\n`,
        python: `${findSnippet(["python3", "python"], "# Write your Python solution here")}\n\n# Add print(...) calls below to test your code\n`,
        java: `${findSnippet(["java"], "class Solution {\n    // Write your Java solution here\n}")}\n`,
      },
    };

    problemDetailCache.set(slug, formatted);
    res.status(200).json({ problem: formatted });
  } catch (error) {
    console.error("Error fetching problem detail:", error.message);
    res.status(500).json({ message: "Failed to load problem details" });
  }
}