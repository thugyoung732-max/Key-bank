import React from 'react';

import { SendFlow } from "@/components/fairmoney/send-flow";
import { requireProfile } from "@/lib/auth";
import { getRecentContacts } from "@/lib/data/queries";

export default async function SendPage({
  searchParams,
}: {
  searchParams: Promise<{ to?: string | string[] }>;
}) {
  const profile = await requireProfile();
  if (!profile.isAdmin) {
    return (
      <div className="space-y-4">
        <header className="fm-rise">
          <p className="fm-label">Transfers paused</p>
          <h1 className="mt-3 font-display text-[30px] font-semibold leading-tight tracking-[-0.02em] text-foreground">
            Sending is currently unavailable
          </h1>
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
            Outgoing transfers are disabled for customer accounts. You can still receive money, deposit funds and request withdrawals.
          </p>
        </header>
      </div>
    );
  }

  const params = await searchParams;
  const initialRecipient = Array.isArray(params.to) ? params.to[0] : params.to;

  const contacts = await getRecentContacts(profile.id, 4);

  return (
    <div className="space-y-8">
      <header className="fm-rise">
        <p className="fm-label">New transfer</p>
        <h1 className="mt-3 font-display text-[30px] font-semibold leading-tight tracking-[-0.02em] text-foreground">
          Send money
        </h1>
        <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
          Search the handle you want to pay, confirm the amount, and the transfer settles instantly
          — the recipient is credited the moment your balance is debited.
        </p>
      </header>

      <SendFlow
        me={{
          username: profile.username,
          displayName: profile.displayName,
          balanceCents: profile.balanceCents,
        }}
        contacts={contacts}
        initialRecipient={initialRecipient}
      />
    </div>
  );
}
