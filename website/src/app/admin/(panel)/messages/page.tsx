import type { Metadata } from "next";
import { MessagesManager } from "@/components/admin/messages-manager";

export const metadata: Metadata = {
  title: "Contact Messages",
  description: "Read, organise and manage enquiries received through the public website contact form.",
};

export default function AdminMessagesPage() {
  return <MessagesManager />;
}
