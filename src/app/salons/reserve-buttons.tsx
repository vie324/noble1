import type { SalonInfo } from "@/lib/salons";

// ネット予約ボタン（はじめての方 / 2回目以降の方）。店舗一覧と店舗ページで共通
// 新規様限定価格は「はじめての方」のフォームにだけ出るため、どちらを選ぶかを案内文で示す
export function ReserveButtons({
  salon,
}: {
  salon: Pick<SalonInfo, "reserveFirstUrl" | "reserveRepeatUrl">;
}) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-2.5">
        <ReserveLink href={salon.reserveFirstUrl} label="はじめての方" />
        <ReserveLink href={salon.reserveRepeatUrl} label="2回目以降の方" />
      </div>
      <p className="text-[11px] text-muted text-center mt-2 leading-relaxed">
        NOBLE系列店のご利用が初めての方は「はじめての方」、
        <br className="hidden sm:inline" />
        ご利用いただいたことがある方は「2回目以降の方」からご予約ください。
      </p>
    </div>
  );
}

function ReserveLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-15 flex-col items-center justify-center rounded-full bg-gold px-3 py-2 text-white shadow-[0_2px_8px_rgba(184,155,94,0.35)] transition-colors hover:bg-gold-dk"
    >
      <span className="text-sm font-semibold leading-tight">{label}</span>
      <span className="mt-0.5 text-[11px] leading-tight opacity-90">
        24時間ネット予約 <span aria-hidden>›</span>
      </span>
    </a>
  );
}
