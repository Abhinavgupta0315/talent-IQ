import { Link } from "react-router";
import { ArrowRight, CheckCircle2, Code2, Sparkles, Users, Video, Zap } from "lucide-react";
import { SignInButton } from "@clerk/react";

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-300">

      <nav className="bg-base-100/80 backdrop-blur-md border-b border-primary/20 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto p-4 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-3 hover:scale-105 transition-transform duration-200"
          >
            <div className="size-10 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg">
              <Sparkles className="size-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent tracking-wider">
                Talent IQ
              </span>
              <span className="text-xs text-base-content/60 font-medium -mt-1">
                Code Together
              </span>
            </div>
          </Link>

          <SignInButton mode="modal">
            <button className="group px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 flex items-center gap-2 cursor-pointer">
              <span>Get Started</span>
              <ArrowRight className="size-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </SignInButton>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div className="space-y-8">
            <div className="badge badge-primary badge-lg gap-2 py-4 px-4">
              <Zap className="size-4" />
              Real-time Collaboration
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Code Together,
              </span>
              <br />
              <span className="text-base-content">Learn Together</span>
            </h1>

            <p className="text-xl text-base-content/70 leading-relaxed max-w-xl">
              The ultimate platform for collaborative coding interviews and pair programming.
              Connect face-to-face, code in real-time, and ace your technical interviews.
            </p>

            <div className="flex flex-wrap gap-3">
              <div className="badge badge-lg badge-outline gap-2 py-3">
                <CheckCircle2 className="size-4 text-success" />
                Live Video Chat
              </div>
              <div className="badge badge-lg badge-outline gap-2 py-3">
                <CheckCircle2 className="size-4 text-success" />
                Code Editor
              </div>
              <div className="badge badge-lg badge-outline gap-2 py-3">
                <CheckCircle2 className="size-4 text-success" />
                Multi-Language
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <SignInButton mode="modal">
                <button className="btn btn-primary btn-lg gap-2">
                  Start Coding Now
                  <ArrowRight className="size-5" />
                </button>
              </SignInButton>

              <a href="#features" className="btn btn-outline btn-lg gap-2">
                <Video className="size-5" />
                Explore Features
              </a>
            </div>

            <div className="stats stats-vertical lg:stats-horizontal bg-base-100 shadow-lg w-full">
              <div className="stat">
                <div className="stat-value text-primary">10K+</div>
                <div className="stat-title">Active Users</div>
              </div>
              <div className="stat">
                <div className="stat-value text-secondary">50K+</div>
                <div className="stat-title">Sessions</div>
              </div>
              <div className="stat">
                <div className="stat-value text-accent">99.9%</div>
                <div className="stat-title">Uptime</div>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-2xl border border-base-300">
            <div className="card-body p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-base-300 pb-3">
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full bg-error" />
                  <span className="size-3 rounded-full bg-warning" />
                  <span className="size-3 rounded-full bg-success" />
                </div>
                <span className="text-xs text-base-content/60 font-mono">two-sum.js</span>
              </div>

              <pre className="bg-base-200 p-4 rounded-xl text-sm font-mono overflow-x-auto text-base-content/90">
{`function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) return [map.get(diff), i];
    map.set(nums[i], i);
  }
}`}
              </pre>

              <div className="flex items-center justify-between text-sm">
                <span className="badge badge-success gap-1">
                  <CheckCircle2 className="size-3.5" />
                  All test cases passed
                </span>
                <span className="text-base-content/60">1-on-1 Live Video Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="features" className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Everything You Need to <span className="text-primary font-mono">Succeed</span>
          </h2>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Powerful features designed to make your coding interviews seamless and productive
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="card bg-base-100 shadow-xl border border-base-300">
            <div className="card-body items-center text-center">
              <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Video className="size-8 text-primary" />
              </div>
              <h3 className="card-title">HD Video Call</h3>
              <p className="text-base-content/70">
                Crystal clear video and audio for seamless communication during interviews
              </p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl border border-base-300">
            <div className="card-body items-center text-center">
              <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Code2 className="size-8 text-primary" />
              </div>
              <h3 className="card-title">Live Code Editor</h3>
              <p className="text-base-content/70">
                Collaborate in real-time with syntax highlighting and multiple language support
              </p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl border border-base-300">
            <div className="card-body items-center text-center">
              <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Users className="size-8 text-primary" />
              </div>
              <h3 className="card-title">Easy Collaboration</h3>
              <p className="text-base-content/70">
                Share your screen, discuss solutions, and learn from each other in real-time
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;