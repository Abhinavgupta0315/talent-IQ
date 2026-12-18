import { useState } from "react";
import { useNavigate } from "react-router";
import {
  CallControls,
  CallingState,
  SpeakerLayout,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import { Loader2, MessageSquare, Users, X } from "lucide-react";
import { Channel, Chat, MessageComposer, MessageList } from "stream-chat-react";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import "stream-chat-react/dist/css/index.css";

function VideoCallUI({ chatClient, channel }) {
  const navigate = useNavigate();
  const { useCallCallingState, useParticipantCount } = useCallStateHooks();
  const callingState = useCallCallingState();
  const participantCount = useParticipantCount();
  const [isChatOpen, setIsChatOpen] = useState(false);

  if (callingState === CallingState.JOINING) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 mx-auto animate-spin text-primary mb-4" />
          <p className="text-lg">Joining call...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex gap-3 relative str-video">
      {/* VIDEO AREA */}
      <div className="flex-1 flex flex-col gap-3 min-w-0">
        {/* TOP BAR */}
        <div className="flex items-center justify-between gap-2 bg-base-100 p-3 rounded-lg border border-base-300">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            <span className="font-semibold text-sm">
              {participantCount} {participantCount === 1 ? "participant" : "participants"}
            </span>
          </div>

          {chatClient && channel && (
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className={`btn btn-sm gap-2 ${isChatOpen ? "btn-primary" : "btn-ghost"}`}
            >
              <MessageSquare className="size-4" />
              Chat
            </button>
          )}
        </div>

        {/* SPEAKER LAYOUT */}
        <div className="flex-1 bg-base-100 rounded-lg overflow-hidden relative min-h-0">
          <SpeakerLayout />
        </div>

        {/* CALL CONTROLS */}
        <div className="bg-base-100 p-3 rounded-lg border border-base-300 flex justify-center">
          <CallControls onLeave={() => navigate("/dashboard")} />
        </div>
      </div>

      {/* CHAT SIDEBAR */}
      {chatClient && channel && isChatOpen && (
        <div className="w-80 flex flex-col rounded-lg overflow-hidden bg-base-100 border border-base-300">
          <div className="bg-base-200 px-4 py-3 border-b border-base-300 flex items-center justify-between">
            <h3 className="font-semibold text-sm">Session Chat</h3>
            <button
              onClick={() => setIsChatOpen(false)}
              className="btn btn-ghost btn-xs btn-circle"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            <Chat client={chatClient} theme="str-chat__theme-dark">
              <Channel channel={channel}>
                <MessageList />
                <MessageComposer />
              </Channel>
            </Chat>
          </div>
        </div>
      )}
    </div>
  );
}

export default VideoCallUI;