import { ContextSidebar } from "@/components/ContextSidebar";
import { ChatArea } from "@/components/ChatArea";

export default function Home() {
  return (
    <>
      <div className="hidden md:flex shrink-0">
        <ContextSidebar />
      </div>
      <ChatArea />
    </>
  );
}
