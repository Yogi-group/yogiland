"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
export default function CustomButton({
  link,
  text,
}: {
  link: string;
  text: string;
}) {
  const router = useRouter();
  return (
    <div>
      <Button
        onClick={() => router.push(link)}
        className="bg-[#F97316] h-[52px] text-[18px] hover:bg-orange-400"
      >
        {text}
      </Button>
    </div>
  );
}
