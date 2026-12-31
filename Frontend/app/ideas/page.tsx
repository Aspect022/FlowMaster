import { redirect } from "next/navigation"

// The studio replaced the first version of the idea page.
export default function IdeasPage() {
  redirect("/studio")
}
