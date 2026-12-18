import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useUser } from "@clerk/react";
import { StreamCall, StreamTheme, StreamVideo } from "@stream-io/video-react-sdk";
import { Loader2, LogOut, PhoneOff } from "lucide-react";
import Navbar from "../components/Navbar";
import CodeEditorPanel from "../components/CodeEditorPanel";
import OutputPanel from "../components/OutputPanel";
import VideoCallUI from "../components/VideoCallUI";
import { PROBLEMS } from "../data/problems";
import { executeCode } from "../lib/codeRunner";
import { getDifficultyBadgeClass } from "../lib/utils";
import { useEndSession, useJoinSession, useSessionById } from "../hooks/useSessions";
import useStreamClient from "../hooks/useStreamClient";

function SessionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useUser();
  const hasAttemptedJoin = useRef(false);

  const [output, setOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const { data: sessionData, isLoading: loadingSession, refetch } = useSessionById(id);
  const joinSessionMutation = useJoinSession();
  const endSessionMutation = useEndSession();

  const session = sessionData?.session;
  const isHost = session?.host?.clerkId === user?.id;
  const isParticipant = session?.participant?.clerkId === user?.id;

  const { call, channel, chatClient, isInitializingCall, streamClient } = useStreamClient(
    session,
    loadingSession,
    isHost,
    isParticipant
  );

  const problemData = session?.problem
    ? Object.values(PROBLEMS).find((p) => p.title === session.problem)
    : null;

  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState(problemData?.starterCode?.[selectedLanguage] || "");

  // Auto-join session agar user host/participant nahi hai aur room open hai
  useEffect(() => {
    if (!session || !user || loadingSession) return;
    if (isHost || isParticipant) return;
    if (session.status === "completed") return;
    if (session.participant) return;
    if (hasAttemptedJoin.current) return;

    hasAttemptedJoin.current = true;
    joinSessionMutation.mutate(id, { onSuccess: () => refetch() });
  }, [session, user, loadingSession, isHost, isParticipant, id]);

  // Session complete hone par dashboard par bhejein
  useEffect(() => {
    if (!session || loadingSession) return;
    if (session.status === "completed") {
      navigate("/dashboard");
    }
  }, [session, loadingSession, navigate]);

  // Problem load hone par starter code set karein
  useEffect(() => {
    if (problemData?.starterCode?.[selectedLanguage]) {
      setCode(problemData.starterCode[selectedLanguage]);
    }
  }, [problemData, selectedLanguage]);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setSelectedLanguage(newLang);
    setCode(problemData?.starterCode?.[newLang] || "");
    setOutput(null);
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    const result = await executeCode(selectedLanguage, code);
    setOutput(result);
    setIsRunning(false);
  };

  const handleEndSession = () => {
    if (window.confirm("Are you sure you want to end this session? All participants will be notified.")) {
      endSessionMutation.mutate(id, {
        onSuccess: () => navigate("/dashboard"),
      });
    }
  };

  return (
    <div className="h-screen bg-base-100 flex flex-col">
      <Navbar />

      <div className="flex-1 min-h-0 grid lg:grid-cols-2">
        {/* LEFT PANEL: PROBLEM + CODE EDITOR + OUTPUT */}
        <div className="min-h-0 h-full flex flex-col border-r border-base-300 overflow-hidden">
          {/* SESSION HEADER */}
          <div className="p-4 bg-base-100 border-b border-base-300 flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-bold truncate">
                  {session?.problem || "Loading..."}
                </h1>
                {session?.difficulty && (
                  <span
                    className={`badge badge-sm capitalize ${getDifficultyBadgeClass(
                      session.difficulty
                    )}`}
                  >
                    {session.difficulty}
                  </span>
                )}
              </div>
              {session?.host && (
                <p className="text-xs text-base-content/60 mt-1">
                  Host: {session.host.name} • {session.participant ? "2/2" : "1/2"} participants
                </p>
              )}
            </div>

            {isHost && session?.status === "active" && (
              <button
                onClick={handleEndSession}
                disabled={endSessionMutation.isPending}
                className="btn btn-error btn-sm gap-2 shrink-0"
              >
                {endSessionMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogOut className="w-4 h-4" />
                )}
                End Session
              </button>
            )}
          </div>

          {/* PROBLEM DESCRIPTION SUMMARY */}
          {problemData && (
            <div className="p-4 bg-base-200 border-b border-base-300 max-h-44 overflow-y-auto text-sm shrink-0">
              <p className="text-base-content/90 mb-2">{problemData.description.text}</p>
              {problemData.examples?.[0] && (
                <div className="bg-base-100 p-2.5 rounded-lg font-mono text-xs">
                  <div>Input: {problemData.examples[0].input}</div>
                  <div>Output: {problemData.examples[0].output}</div>
                </div>
              )}
            </div>
          )}

          {/* CODE EDITOR */}
          <div className="flex-1 min-h-0">
            <CodeEditorPanel
              selectedLanguage={selectedLanguage}
              code={code}
              isRunning={isRunning}
              onLanguageChange={handleLanguageChange}
              onCodeChange={(value) => setCode(value || "")}
              onRunCode={handleRunCode}
            />
          </div>

          {/* OUTPUT */}
          <div className="h-44 shrink-0">
            <OutputPanel output={output} />
          </div>
        </div>

        {/* RIGHT PANEL: STREAM VIDEO CALL + CHAT */}
        <div className="min-h-0 h-full bg-base-200 p-4 overflow-hidden">
          {isInitializingCall ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <Loader2 className="w-12 h-12 mx-auto animate-spin text-primary mb-4" />
                <p className="text-lg">Connecting to video call...</p>
              </div>
            </div>
          ) : !streamClient || !call ? (
            <div className="h-full flex items-center justify-center">
              <div className="card bg-base-100 shadow-xl max-w-md">
                <div className="card-body items-center text-center">
                  <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mb-3">
                    <PhoneOff className="w-8 h-8 text-error" />
                  </div>
                  <h2 className="card-title text-xl">Connection Failed</h2>
                  <p className="text-base-content/70 text-sm">
                    Unable to connect to the video call. Check your Stream keys and backend `/api/chat/token`.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full">
              <StreamVideo client={streamClient}>
                <StreamTheme className="h-full">
                  <StreamCall call={call}>
                    <VideoCallUI chatClient={chatClient} channel={channel} />
                  </StreamCall>
                </StreamTheme>
              </StreamVideo>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SessionPage;