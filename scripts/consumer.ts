// Compile against both public entry points, just as a bundler consumer would.
import type { ClientRequest, ServerNotification } from "@pwrdrvr/codex-app-server-protocol";
import type {
  Model, ThreadItem, ThreadTurnsListResponse, Turn,
} from "@pwrdrvr/codex-app-server-protocol/v2";

const effort: Model["supportedReasoningEfforts"][number]["reasoningEffort"] = "persistent";
const start: ClientRequest = {
  method: "turn/start", id: 1, params: { threadId: "t", input: [], effort },
};
const sleep: ThreadItem = { type: "sleep", id: "s", durationMs: 1000 };

const sample: ClientRequest = {
  method: "thread/sample", id: 2,
  params: { threadId: "t", expectedTurnId: "r", prompt: "Summarize", stream: true },
};
const delta: ServerNotification = {
  method: "thread/sample/textDelta", params: { requestId: 2, delta: "Text" },
};

function nextMetadataPage(turn: ThreadTurnsListResponse["data"][number]): ClientRequest | null {
  const cursor = turn.metadata?.nextCursor;
  if (cursor == null) return null;
  return {
    method: "thread/metadata/list", id: 3,
    params: { threadId: "t", turnId: turn.id, cursor },
  };
}

const clientTurnId: Turn["clientTurnId"] = null;
