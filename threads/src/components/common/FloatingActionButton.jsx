import paths from "@/configs/path";
import { cn } from "@/lib/utils";
import React from "react";
import { Button } from "@/components/ui";
import { Link } from "react-router";
import PlusNavIcon from "@/icons/plusNav.svg?react";

function FloatingActionButton({ className }) {
  return (
    <Button
      asChild
      className={cn(
        "bg-background hover:bg-background/90 fixed right-6 bottom-6 z-40 hidden size-14 h-15 w-20 items-center justify-center rounded-2xl shadow-lg sm:flex",
        className,
      )}
      variant="outline"
    >
      <Link to={paths.create}>
        <PlusNavIcon className="stroke-foreground size-6" />
      </Link>
    </Button>
  );
}

export default FloatingActionButton;
