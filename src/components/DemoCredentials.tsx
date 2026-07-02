"use client";

import { Check, Copy, KeyRound } from "lucide-react";
import { useState } from "react";

type DemoCredentialsProps = {
  username: string;
  password: string;
  compact?: boolean;
};

export function DemoCredentials({
  username,
  password,
  compact = false,
}: DemoCredentialsProps) {
  const [copied, setCopied] = useState<"username" | "password" | "all" | null>(
    null
  );

  const copy = async (text: string, field: "username" | "password" | "all") => {
    await navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <KeyRound size={14} className="text-[#1a73e8] shrink-0" />
        <span className="text-[#5f6368]">Demo login:</span>
        <CredentialChip
          label="User"
          value={username}
          copied={copied === "username"}
          onCopy={() => copy(username, "username")}
        />
        <CredentialChip
          label="Pass"
          value={password}
          copied={copied === "password"}
          onCopy={() => copy(password, "password")}
        />
        <button
          type="button"
          onClick={() =>
            copy(`Username: ${username}\nPassword: ${password}`, "all")
          }
          className="text-xs text-[#1a73e8] hover:underline"
        >
          {copied === "all" ? "Copied!" : "Copy both"}
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#d2e3fc] bg-[#e8f0fe]/50 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#d2e3fc] bg-[#e8f0fe]">
        <KeyRound size={18} className="text-[#1a73e8]" />
        <h3 className="text-sm font-medium text-[#202124]">Demo login credentials</h3>
        <span className="text-xs text-[#5f6368] ml-auto">Use to explore the live app</span>
      </div>
      <div className="p-4 grid sm:grid-cols-2 gap-3">
        <CredentialRow
          label="Username"
          value={username}
          copied={copied === "username"}
          onCopy={() => copy(username, "username")}
        />
        <CredentialRow
          label="Password"
          value={password}
          copied={copied === "password"}
          onCopy={() => copy(password, "password")}
        />
      </div>
      <div className="px-4 pb-4">
        <button
          type="button"
          onClick={() =>
            copy(`Username: ${username}\nPassword: ${password}`, "all")
          }
          className="text-sm text-[#1a73e8] hover:underline inline-flex items-center gap-1.5"
        >
          {copied === "all" ? (
            <>
              <Check size={14} />
              Copied both credentials
            </>
          ) : (
            <>
              <Copy size={14} />
              Copy username & password
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function CredentialRow({
  label,
  value,
  copied,
  onCopy,
}: {
  label: string;
  value: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg bg-white border border-[#dadce0]">
      <div className="min-w-0">
        <p className="text-xs text-[#5f6368]">{label}</p>
        <p className="text-sm font-medium text-[#202124] font-mono truncate">
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={onCopy}
        className="shrink-0 p-2 rounded-full hover:bg-[#f1f3f4] text-[#5f6368] hover:text-[#1a73e8] transition-colors"
        aria-label={`Copy ${label}`}
      >
        {copied ? <Check size={16} className="text-[#34a853]" /> : <Copy size={16} />}
      </button>
    </div>
  );
}

function CredentialChip({
  label,
  value,
  copied,
  onCopy,
}: {
  label: string;
  value: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-[#dadce0] hover:border-[#1a73e8] font-mono text-xs text-[#202124] transition-colors"
    >
      <span className="text-[#5f6368]">{label}:</span>
      {value}
      {copied ? <Check size={12} className="text-[#34a853]" /> : <Copy size={12} />}
    </button>
  );
}
